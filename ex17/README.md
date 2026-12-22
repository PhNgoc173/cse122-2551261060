# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Giới thiệu
Biểu mẫu **Đăng ký tài khoản** kiểm tra dữ liệu đầu vào phía trình duyệt (Client-side Validation) bằng JavaScript và biểu thức chính quy (Regex).

## Tính năng
- Kiểm tra 4 trường: Họ và tên (tối thiểu 2 ký tự), Email (có `@` và tên miền phía sau), Mật khẩu (tối thiểu 6 ký tự), Xác nhận mật khẩu (không rỗng và khớp mật khẩu).
- Phản hồi trực quan bằng `input.loi` (viền `2px solid #dc2626`, nền `#fef2f2`) kèm `<div class="tb loi">` chữ `#dc2626`, hoặc `input.ok` (viền `2px solid #16a34a`, nền `#ffffff`) kèm `<div class="tb ok">` chữ `#16a34a`.
- Kiểm tra ngay khi bấm nút **Đăng ký** và khi người dùng gõ sửa (`input` event).

## Công nghệ sử dụng
- HTML5 (`<form>`, `<label>`, `<input>`, `<button>`)
- CSS3
- JavaScript (Regex, Event Listener)

## Cấu trúc thư mục
```text
bai-17/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
Cách chạy
Mở thư mục ex17.

Mở tệp index.html bằng trình duyệt web.

Kết quả
Khung <form class="the-dk"> rộng 560px, viền #fed7aa, bo góc 12px, nền #FFFFFF trên nền trang #fff7ed, nút Đăng ký nền #c2410c, hiển thị đúng trạng thái hợp lệ/lỗi dưới từng ô nhập.