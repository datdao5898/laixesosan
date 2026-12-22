"""Lộ trình học: chia 600 câu thành bài ngắn theo chủ đề, kiểm tra đủ và không trùng,
rồi ghi danh sách bài vào index.html giữa hai mốc LO-TRINH.
Dùng: python lo-trinh.py <thư mục ly-thuyet>"""
import json,re,sys,html
sys.stdout.reconfigure(encoding='utf-8'); D=sys.argv[1]
SVG={
'liet':'<circle cx="24" cy="24" r="22" fill="#d0202e"/><rect x="10" y="19" width="28" height="10" rx="1" fill="#fff"/>',
'bien':'<path d="M24 4 46 43H2Z" fill="#ffd21f" stroke="#d0202e" stroke-width="4.5" stroke-linejoin="round"/><path d="M24 17v13" stroke="#111" stroke-width="4.5" stroke-linecap="round"/><circle cx="24" cy="36.5" r="2.6" fill="#111"/>',
'quytac':'<circle cx="24" cy="24" r="22" fill="#0b62b4"/><path d="M24 39V16" stroke="#fff" stroke-width="6"/><path d="M24 7 34 20H14Z" fill="#fff"/>',
'sahinh':'<path d="M24 4 46 43H2Z" fill="#ffd21f" stroke="#d0202e" stroke-width="4.5" stroke-linejoin="round"/><path d="M24 17v22M14.5 29h19" stroke="#111" stroke-width="5"/>',
'kythuat':'<rect x="4" y="2" width="40" height="44" rx="4" fill="#0b62b4"/><rect x="10" y="8" width="28" height="28" fill="#fff"/><path d="M16 30 27 19" stroke="#111" stroke-width="5" stroke-linecap="round"/><path d="M33 14a7 7 0 1 1-9 9l5-.6 3.4-3.4Z" fill="#111"/>',
'vanhoa':'<rect x="4" y="2" width="40" height="44" rx="4" fill="#0b62b4"/><rect x="10" y="8" width="28" height="28" fill="#fff"/><path d="M24 12v20M14 22h20" stroke="#d0202e" stroke-width="7"/>'}
# (mã, tên, ghi chú, chương gồm trong nhóm, [(mã bài, tên bài, danh sách câu)])
N=[
('liet','Câu điểm liệt','Mỗi đề có 1 câu, sai là trượt. Có giải thích từng câu',None,[
 ('liet-cam','Hành vi bị cấm, rượu bia, đua xe','19-28,30,32,52,197,254'),
 ('liet-mo-to','Đi mô tô: mũ bảo hiểm, chở người','35,63-68,70-74,206,255,260'),
 ('liet-nhuong','Nhường đường, vượt, quay đầu, lùi xe','34,47,48,53,55,58,85-89,91-93,97,98,198,253'),
 ('liet-giam-toc','Giảm tốc độ, đường khó đi','90,102,117,163,165,167,215,226,234,245,246,252')]),
('bien','Biển báo và vạch kẻ đường','Ra 9/30 câu trong đề',[5],[
 ('bien-cam-xe','Cấm theo loại xe','301-307,321,331-334,340-346,349-351,358'),
 ('bien-cam-re','Cấm vượt, cấm rẽ, cấm quay đầu','308-320,322-324'),
 ('bien-cam-di','Cấm đi vào, cấm đỗ, giới hạn kích thước','325-330,335-339,347,348,352-357,359'),
 ('bien-toc-do','Tốc độ và hết lệnh cấm','360-366,435-439'),
 ('bien-giao-nhau','Nơi giao nhau, đường sắt, đường ưu tiên','367-375,377-383,386-388'),
 ('bien-duong-hep','Đường hẹp, đường đôi, cầu và hầm','376,384,385,389-402'),
 ('bien-nguy-hiem','Các biển nguy hiểm khác','403-425'),
 ('bien-lan','Làn đường và hướng phải đi','426-434,440-443,455,461-463'),
 ('bien-chi-dan','Biển chỉ dẫn','444-454,456-460'),
 ('bien-cao-toc','Biển trên đường cao tốc','464-475'),
 ('bien-vach','Vạch kẻ đường','476-485')]),
('quytac','Quy tắc giao thông','Ra 8/30 câu trong đề',[1],[
 ('qt-khai-niem','Khái niệm cơ bản','1-18'),
 ('qt-cam','Hành vi bị cấm','19-32,52'),
 ('qt-hieu-lenh','Hiệu lệnh, đèn và còi','33,36-40,49-51,80'),
 ('qt-chuyen-huong','Làn đường, chuyển hướng, lùi, quay đầu','43-45,54-58,78,79,83-86'),
 ('qt-vuot','Vượt xe và tránh xe','46-48,53,81,82,87-89,108-110'),
 ('qt-nhuong','Nhường đường, nơi giao nhau, đường sắt','34,90-102,107,165,167'),
 ('qt-dung-do','Dừng, đỗ, qua phà, qua hầm, kéo xe','42,59-62,77,103-106'),
 ('qt-mo-to','Đi mô tô, xe gắn máy','35,63-76'),
 ('qt-cao-toc','Đi trên đường cao tốc','111-117'),
 ('qt-bang-lai','Độ tuổi và hạng bằng lái','118-135'),
 ('qt-giay-to','Giấy tờ và điểm bằng lái','136-143'),
 ('qt-toc-do','Tốc độ và khoảng cách an toàn','41,144-163,166'),
 ('qt-van-tai','Chở người và chở hàng','164,168-180')]),
('sahinh','Sa hình và xử lý tình huống','Ra 9/30 câu trong đề',[6],[
 ('sh-di-truoc-1','Xe nào đi trước, phần 1','487-498,501,504,506,516,517,520,525,533,534,536,540'),
 ('sh-di-truoc-2','Xe nào đi trước, phần 2','541,546,549,551,567-569,575,576,583-586,588,589,591,593'),
 ('sh-huong','Hướng nào được phép đi','507,511,512,514,519,521-524,526,532,535,537,539,545,550,570,571,594'),
 ('sh-den','Đèn tín hiệu và làn đường','486,499,500,502,503,528,529,538,542,543,547,548,553,554,559-563,565,566'),
 ('sh-vuot','Vượt xe, đỗ xe, kéo xe','505,508-510,513,515,518,527,530,531,552,555-558,564,592,598,599'),
 ('sh-xu-ly','Bạn xử lý thế nào','544,572-574,577-582,587,590,595-597,600')]),
('kythuat','Kỹ thuật lái và cấu tạo xe','Ra 2/30 câu trong đề',[3,4],[
 ('kt-den-bao','Đèn báo và thiết bị trên xe','227-231,286-290,293-300'),
 ('kt-so-doc','Khởi hành, vào số, lên xuống dốc','207-209,211-214,218,220-223,237-239,243,252,262'),
 ('kt-re','Rẽ, quay đầu, lùi, mở cửa xe','210,215-217,219,234-236,246,247,253,254,256'),
 ('kt-kho','Trời mưa, ban đêm, cao tốc','224-226,240,241,244,245,248-251,263'),
 ('kt-mo-to','Kỹ thuật đi mô tô','206,242,255,257-261,285'),
 ('kt-cau-tao','Cấu tạo và bảo dưỡng','232,233,264-284,291,292')]),
('vanhoa','Văn hóa giao thông, cứu nạn','Ra 1/30 câu trong đề',[2],[
 ('vh-dao-duc','Văn hóa và đạo đức người lái xe','181-187,189-193,198,200,201'),
 ('vh-cuu-nan','Tai nạn, sơ cứu, chữa cháy','188,194-197,199,202-205')])]
def no(r):
    o=[]
    for p in r.split(','):
        a,_,b=p.partition('-'); o+=range(int(a),int(b or a)+1)
    return o
C=json.load(open(D+'/cau-hoi.json',encoding='utf-8'))['cau']; tong=[]; out=[]; ma=set()
for k,ten,ghi,ch,bai in N:
    can=sorted(q['id'] for q in C if (q.get('diemLiet') if ch is None else q['chuong'] in ch))
    co=[i for _,_,r in bai for i in no(r)]
    assert sorted(co)==can,(ten,'thiếu',sorted(set(can)-set(co)),'thừa',sorted(set(co)-set(can)),'trùng',sorted({i for i in co if co.count(i)>1}))
    if ch: tong+=co
    li=[]
    for m,t,r in bai:
        assert m not in ma; ma.add(m); n=len(no(r)); assert 7<=n<=25,(m,n)
        li.append(f'<li><a href="#bai-{m}" data-r="{r}"><i class="ring"></i><b>{html.escape(t)}</b><span>{n} câu</span></a></li>')
    out.append(f'<details class="nhom" data-g="{k}"{" open" if k=="liet" else ""}><summary><svg viewBox="0 0 48 48" aria-hidden="true">{SVG[k]}</svg><span class="nt"><b>{ten}</b><small>{ghi}</small></span><span class="nc">{len(can)} câu</span></summary><ul>\n'+'\n'.join(li)+'\n</ul></details>')
assert sorted(tong)==list(range(1,601))
f=D+'/index.html'; s=open(f,encoding='utf-8',newline='').read()
s,n=re.subn(r'(<!--LO-TRINH-->).*?(<!--/LO-TRINH-->)',lambda m:m[1]+'\n'+'\n'.join(out)+'\n'+m[2],s,flags=re.S); assert n==1
open(f,'w',encoding='utf-8',newline='').write(s)
print('ĐẠT',len(ma),'bài,',len(N),'nhóm, đủ 600 câu, không trùng')
