"""Kiểm tra cau-hoi.json và hình. Dùng: python kiem-tra.py <thư mục dữ liệu>"""
import json,os,re,sys
from PIL import Image
sys.stdout.reconfigure(encoding='utf-8'); D=sys.argv[1]
d=json.load(open(D+'/cau-hoi.json',encoding='utf-8')); C=d['cau']; loi=[]
def ck(x,m):
    if not x: loi.append(m)
ck([q['id'] for q in C]==list(range(1,601)),'thiếu/lệch số câu')
ck([sum(q['chuong']==k for q in C) for k in range(1,7)]==[180,25,58,37,185,115],'số câu theo chương')
ck(sum(q.get('diemLiet',False) for q in C)==60,'60 điểm liệt')
G=json.load(open(D+'/giai-thich.json',encoding='utf-8'))['cau']
ck({q['id'] for q in C}==set(map(int,G)),'câu thiếu giải thích: %s'%sorted({q['id'] for q in C}-set(map(int,G))))
ck(set(map(int,G))<=set(range(1,601)) and all(len(g)==2 and 40<=len(g[0])<=260 for g in G.values()),'giải thích sai dạng')
for q in C:
    ck(2<=len(q['dapAn'])<=4 and 1<=q['dung']<=len(q['dapAn']),f"{q['id']} đáp án")
    ck(len(set(q['dapAn']))==len(q['dapAn']) and all(q['dapAn']),f"{q['id']} phương án trùng/rỗng")
    lap={m[1].lower() for m in re.finditer(r'\b(\w+) \1\b',q['cauHoi'])}-{'kéo','vi'}  # "máy kéo kéo theo", "hành vi vi phạm" là đúng
    ck(q['cauHoi'] and not lap,f"{q['id']} nghi lặp chữ: {lap}")
    if 'hinh' in q:
        with Image.open(f"{D}/img/{q['hinh']}") as im: im.load(); ck(list(im.size)==q['kichThuoc'],f"{q['id']} cỡ hình")
    else: ck(q['id']<=300,f"{q['id']} thiếu hình")
ck(set(os.listdir(D+'/img'))=={q['hinh'] for q in C if 'hinh' in q},'hình thừa/thiếu')
for h,n,l in(('A1-A',250,20),('B1',300,30)):
    v=d['hang'][h]; ck(len(v['cau'])==n and len(v['diemLiet'])==l and set(v['diemLiet'])<=set(v['cau'])|{q['id'] for q in C if q.get('diemLiet')},h)
    print(h,'điểm liệt ngoài danh sách hạng:',sorted(set(v['diemLiet'])-set(v['cau'])),'| ngoài 60 câu:',sorted(set(v['diemLiet'])-{q['id'] for q in C if q.get('diemLiet')}))
print('LỖI' if loi else 'ĐẠT',len(loi)); [print(' ',x) for x in loi]; sys.exit(bool(loi))
