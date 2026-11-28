# Sân Tập Số Sàn

Mô phỏng lái ô tô số sàn và 11 bài sa hình sát hạch hạng B, chạy ngay trên trình duyệt.

**Dùng thử:** https://laixesosan.com/

- Tập côn, ga, phanh, điểm bám, lên xuống số, phanh tay.
- Luyện từng bài thi hoặc thi đủ sa hình (18 phút, 100 điểm, đạt từ 80).
- Barem trừ điểm và danh mục bài theo Thông tư 12/2025/TT-BCA (thay cho Thông tư 05/2024/TT-BGTVT từ 01/3/2025).

> Đây là công cụ ôn tập, không phải phần mềm chính thức và không thay thế quy định cũng như sân thi thật.

## Chạy trên máy

Mở `index.html` bằng trình duyệt là lái được ngay, không cần cài đặt gì.

Các liên kết sang trang hướng dẫn dùng đường dẫn không đuôi (`/huong-dan`) như trên trang thật, nên muốn bấm được chúng thì chạy qua một máy chủ tĩnh có hỗ trợ kiểu đường dẫn này, ví dụ `npx serve`.

Góc nhìn khoang lái vẽ bằng WebGL qua [three.js](https://threejs.org) (giấy phép MIT, bản rút gọn trong `vendor/`), chỉ tải khi vào khoang lái. Máy không có WebGL hoặc mở thẳng file `index.html` thì tự dùng cách vẽ canvas 2D.

## Pháp lý

- [Điều khoản sử dụng](dieu-khoan.html)
- [Chính sách bảo mật](chinh-sach-bao-mat.html)
- Giấy phép: [MIT](LICENSE)
