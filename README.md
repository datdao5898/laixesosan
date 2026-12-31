# Sân Tập Số Sàn

Mô phỏng lái ô tô số sàn và 11 bài sa hình sát hạch hạng B, chạy ngay trên trình duyệt.

**Dùng thử:** https://laixesosan.com/

- Tập côn, ga, phanh, điểm bám, lên xuống số, phanh tay.
- Luyện từng bài thi hoặc thi đủ sa hình (18 phút, 100 điểm, đạt từ 80).
- Barem trừ điểm và danh mục bài theo Thông tư 12/2025/TT-BCA (thay cho Thông tư 05/2024/TT-BGTVT từ 01/3/2025).
- Các trang đọc (hướng dẫn, sa hình, điều khoản, bảo mật, 404) dùng chung `trang.css` và `trang.js`. Trang chủ và `ly-thuyet/` có CSS riêng.
- Thi thử lý thuyết hạng B từ bộ 600 câu (`ly-thuyet/`). Dữ liệu tách từ PDF gốc bằng `ly-thuyet/_build/tach-600-cau.py`, kiểm tra bằng `kiem-tra.py`. 42 bài học theo chủ đề khai báo trong `lo-trinh.py`; sửa xong chạy `python ly-thuyet/_build/lo-trinh.py ly-thuyet` để ghi lại vào trang. Lời giải thích từng câu nằm trong `ly-thuyet/giai-thich.json` (`"số câu": ["giải thích", "điều khoản"]`).

> Đây là công cụ ôn tập, không phải phần mềm chính thức và không thay thế quy định cũng như sân thi thật.

## Hai bản lái

| Địa chỉ | File | Dành cho |
|---|---|---|
| `/` | `index.html`, mã và hình trong `v2/` | Máy tính có bàn phím |
| `/v1/` | `v1/index.html` | Điện thoại, máy yếu |

`may-chu/index.js` xem loại máy ở địa chỉ `/`: điện thoại nhận luôn nội dung của `v1/index.html`, trừ link bài đường trường và `?mo=1`. Link `/v2/` cũ chuyển về `/` (khai báo trong `_redirects`). Cả hai bản nhận `?bai=<tên bài>` và dùng chung tiến độ học trong trình duyệt.

## Chạy trên máy

Các trang dùng đường dẫn gốc (`/v2/app.js`, `/vendor/...`) và đường dẫn không đuôi (`/huong-dan`) nên cần chạy qua một máy chủ tĩnh, ví dụ `npx serve`. Muốn thử cả phần chọn bản theo máy và đăng nhập thì chạy `npx wrangler dev`.

## Bản chính (`index.html`, `v2/`)

Khoang lái, sân thi và phố 3D dựng bằng three.js. Mã nguồn chia nhỏ trong `v2/_src/`, ghép theo thứ tự tên rồi đóng gói bằng esbuild (kèm gói `three`) thành `v2/app.js`; sửa trong `_src`, không sửa thẳng `app.js`. Có hai mức hình Đẹp và Nhẹ, web tự chọn theo tốc độ của máy.

- Mẫu xe: [“2014 Toyota Corolla E180 EU (with interior)”](https://sketchfab.com/3d-models/2014-toyota-corolla-e180-eu-with-interior-36f95efb0585464cae43a25a3b3392e8) của Armored Wave, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã sửa thành xe số sàn và bỏ biểu trưng. Dòng ghi công trong menu chọn bài phải giữ lại.
- Cây, bầu trời, ảnh vật liệu: [Poly Haven](https://polyhaven.com) và [ambientCG](https://ambientcg.com), CC0.

## Bản cũ (`v1/`)

Góc nhìn khoang lái vẽ bằng WebGL qua [three.js](https://threejs.org) (giấy phép MIT, bản rút gọn trong `vendor/`), chỉ tải khi vào khoang lái. Máy không có WebGL thì tự dùng cách vẽ canvas 2D.

Góc nhìn từ ngoài xe dùng mẫu xe 3D [“Midsize luxury sedan”](https://sketchfab.com/3d-models/midsize-luxury-sedan-dab00c8791c34b6aab2130e68de6c2cb) của MaG80, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Bản trong `vendor/car-sedan-1.glb` đã bỏ vô lăng, bóng đổ và ảnh nền, nén toạ độ; sơn, kính, đèn được thay bằng chất liệu riêng khi chạy. Tải mẫu lỗi thì dùng mẫu xe tự dựng bằng code.

## Pháp lý

- [Điều khoản sử dụng](dieu-khoan.html)
- [Chính sách bảo mật](chinh-sach-bao-mat.html)
- Giấy phép: [MIT](LICENSE)
