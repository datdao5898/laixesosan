"""Tách bộ 600 câu hỏi (PDF Cục CSGT) thành JSON + hình.
Dùng: python tach-600-cau.py <600-cau.pdf> <cong-van-2262.pdf> <thư mục ra>"""
import sys,re,json,os,pymupdf
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
sys.stdout.reconfigure(encoding='utf-8')
src,cv,out=sys.argv[1:4]
os.makedirs(out+'/img',exist_ok=True)
CH=[(1,180,'Quy định chung và quy tắc giao thông đường bộ'),(181,205,'Văn hóa giao thông, đạo đức người lái xe, kỹ năng phòng cháy, chữa cháy và cứu hộ, cứu nạn'),(206,263,'Kỹ thuật lái xe'),(264,300,'Cấu tạo và sửa chữa'),(301,485,'Báo hiệu đường bộ'),(486,600,'Giải thế sa hình và kỹ năng xử lý tình huống giao thông')]
# Đính chính lỗi in trong PDF gốc: (câu, chữ gốc, chữ sửa, lý do)
SUA=[(35,'phải phải quan sát','phải quan sát','lặp chữ'),
 (177,'như như thế nào','như thế nào','lặp chữ'),
 (179,'giao thông đường khi vận chuyển','giao thông khi vận chuyển','thừa chữ'),
 (188,'động mach','động mạch','thiếu dấu'),
 (543,'Xe tải (A)','Xe tải (B)','nhãn ngược với hình: A là xe khách, B là xe tải'),
 (543,'Xe khách (B)','Xe khách (A)','nhãn ngược với hình: A là xe khách, B là xe tải')]
# phụ lục
pl=''.join(p.get_text() for p in pymupdf.open(cv)); pl=pl[pl.index('PHỤ LỤC 1'):]
a,b=pl.split('PHỤ LỤC 2'); b,c=b.split('PHỤ LỤC 3')
nums=lambda t:[int(x) for x in re.findall(r'^(\d{1,3})\s*$',t,re.M)]
def two(t):
    m=re.search(r'^\s*6\. Nhóm',t,re.M); return nums(t[:m.start()]),nums(t[m.end():])
A,Al=two(a); B1,B1l=two(b); L=nums(c)
assert (len(A),len(Al),len(B1),len(B1l),len(L))==(250,20,300,30,60),(len(A),len(Al),len(B1),len(B1l),len(L))
doc=pymupdf.open(src); Q=[]; cur=None; warn=[]; started=False
clean=lambda s:re.sub(r'\s+',' ',s).strip()
for pi,p in enumerate(doc):
    ul=[g['rect'] for g in p.get_drawings() if g.get('fill') and max(g['fill'])<0.3 and g['rect'].height<3.2 and g['rect'].width>3]
    spans={}
    items=[]
    for bl in p.get_text('rawdict')['blocks']:
        for l in bl.get('lines',[]):
            ch=[(c['c'],c['bbox'],s['flags']) for s in l['spans'] for c in s['chars']]
            t=''.join(c[0] for c in ch)
            # vài câu in phương án thành nhiều cột trên một dòng: cắt theo cột
            cut=[0]+[m.start(1) for m in re.finditer(r'\s{3,}([1-4]\s*\.\s)',t)]+[len(t)]
            for a,b in zip(cut,cut[1:]):
                seg=[c for c in ch[a:b]]
                while seg and seg[-1][0].isspace(): seg.pop()
                if not seg: continue
                bb=[seg[0][1][0],l['bbox'][1],seg[-1][1][2],l['bbox'][3]]
                o={'bbox':bb,'bold':all(c[2]&16 for c in seg if c[0].strip())}
                items.append((bb[1],bb[0],'t',o,''.join(c[0] for c in seg)))
    for im in p.get_image_info():
        items.append((im['bbox'][1],im['bbox'][0],'i',im,None))
    # gộp các mảnh cùng dòng
    items.sort(key=lambda x:(round(x[0]/4),x[1]))
    for y,x,k,o,t in items:
        r=pymupdf.Rect(o['bbox'])
        if k=='i':
            if cur and r.width>15 and r.height>15: cur['im'].append((pi,r))
            continue
        ct=clean(t)
        if re.fullmatch(r'\d{1,3}',ct) and (r.y0<60 or r.y0>770): continue
        m=re.match(r'Câu\s*(\d+)\s*[.:]\s*(.*)',ct)
        if m and int(m[1])==len(Q)+1:
            cur={'id':int(m[1]),'q':m[2],'o':[],'im':[],'pg':pi+1}; Q.append(cur); continue
        if cur is None: continue
        bold=o['bold']
        if re.match(r'(CHƯƠNG|Chương)\s+[IVX]+',ct) or (bold and cur['o'] and not re.match(r'[1-4]\s*\.',ct)):
            warn.append((cur['id'],'bỏ dòng đậm',ct)); continue
        w=sum(max(0,min(u.x1,r.x1)-max(u.x0,r.x0)) for u in ul if r.y1-5<u.y0<r.y1+2.5)
        frac=w/max(1,r.width)
        m=re.match(r'([1-4])\s*[.]\s*(.*)',ct)
        if m and not bold and all(x[2]!=int(m[1]) for x in cur['o']):
            cur['o'].append([m[2],[frac],int(m[1])])
        elif cur['o']: cur['o'][-1][0]+=' '+ct; cur['o'][-1][1].append(frac)
        elif cur['im'] and cur['im'][-1][0]==pi and re.fullmatch(r'[\d\s]+',ct): cur['im'].append((pi,r))  # số chú thích dưới hình
        else:
            if not bold: warn.append((cur['id'],'chữ thường trong đề',ct))
            cur['q']+=' '+ct
res=[]; pool=ThreadPoolExecutor(6); jobs=[]
for q in Q:
    i=q['id']; q['o'].sort(key=lambda x:x[2])
    if [x[2] for x in q['o']]!=list(range(1,len(q['o'])+1)): warn.append((i,'số thứ tự',[x[2] for x in q['o']]))
    for x in q['o']:
        if re.search(r'\s[1-4]\s*\.\s',x[0]): warn.append((i,'nghi dính phương án',x[0]))
    sc=[sum(x[1])/len(x[1]) for x in q['o']]; ok=[k+1 for k,s in enumerate(sc) if s>.5]
    if len(ok)!=1 or any(.1<s<.8 for s in sc): warn.append((i,'đáp án',[round(s,2) for s in sc]))
    if not 2<=len(q['o'])<=4: warn.append((i,'số phương án',len(q['o'])))
    e={'id':i,'chuong':next(k+1 for k,c in enumerate(CH) if c[0]<=i<=c[1]),'cauHoi':clean(q['q']),'dapAn':[clean(x[0]) for x in q['o']],'dung':ok[0] if len(ok)==1 else None}
    if i in L: e['diemLiet']=True
    if q['im']:
        pgs=sorted({a for a,_ in q['im']}); parts=[]
        for pg in pgs:
            r=pymupdf.Rect()
            for a,b in q['im']:
                if a==pg: r=b if r.is_empty else r|b
            pm=doc[pg].get_pixmap(dpi=160,clip=r); parts.append(Image.frombytes('RGB',(pm.width,pm.height),pm.samples))
        if len(parts)>1: warn.append((i,'hình qua trang',len(parts)))
        W=max(x.width for x in parts); im=Image.new('RGB',(W,sum(x.height for x in parts)),'white'); y=0
        for x in parts: im.paste(x,(0,y)); y+=x.height
        jobs.append(pool.submit(im.save,f'{out}/img/{i:03d}.webp',quality=82,method=4)); e['hinh']=f'{i:03d}.webp'; e['kichThuoc']=[im.width,im.height]
    elif i>300 : warn.append((i,'không có hình',''))
    for c,a,b,_ in SUA:
        if c==i:
            assert a in e['cauHoi']+' '.join(e['dapAn']),(c,a)
            e['cauHoi']=e['cauHoi'].replace(a,b); e['dapAn']=[t.replace(a,b) for t in e['dapAn']]
    res.append(e)
[j.result() for j in jobs]
data={'nguon':'Bộ 600 câu hỏi dùng cho sát hạch lái xe cơ giới đường bộ, Cục CSGT, Công văn 2262/CSGT-P5 ngày 07/5/2025, áp dụng từ 01/6/2025',
 'dinhChinh':[{'cau':c,'goc':a,'sua':b,'lyDo':l} for c,a,b,l in SUA],
 'deThi':{'B':{'soCau':30,'phut':20,'dat':27,'diemLiet':1,'theoChuong':[8,1,1,1,9,9],'hetHieuLuc':'2027-02-28'}},
 'chuong':[{'so':k+1,'ten':c[2],'tu':c[0],'den':c[1]} for k,c in enumerate(CH)],
 'hang':{'A1-A':{'cau':sorted(set(A)),'diemLiet':Al},'B1':{'cau':sorted(set(B1)),'diemLiet':B1l}},'cau':res}
json.dump(data,open(out+'/cau-hoi.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('câu',len(res),'có hình',sum('hinh' in e for e in res),'điểm liệt',sum('diemLiet' in e for e in res),'thiếu đáp án',[e['id'] for e in res if not e['dung']])
print('ảnh ngoài chương 5-6',[e['id'] for e in res if 'hinh' in e and e['id']<=300])
print('cảnh báo',len(warn)); [print(*w) for w in warn[:70]]
