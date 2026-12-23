# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

## Giới thiệu
Biểu mẫu đăng ký tham gia Câu lạc bộ Lập trình Web sử dụng **Bootstrap 6 (6.0.0-alpha.2)** qua CDN (JS dạng ES module) kết hợp CSS và JavaScript riêng.

## Tính năng
- Bố cục Card căn giữa `.club-card` (`max-width: 720px`) với `.card-header.bg-success.fg-contrast-success`.
- Lưới biểu mẫu `form.row.g-5` chia 2 cột từ breakpoint `md` (`md:col-6`) và trải 100% (`col-12`).
- Sử dụng cú pháp Bootstrap 6: `.form-field`, `<select class="form-control">`, `.radio`, `.check`, `.btn-solid.theme-secondary`, `.btn-solid.theme-success`, `data-bs-validate`.
- Xử lý gửi biểu mẫu bằng JavaScript (`checkValidity()`), hiển thị thông báo vào `#ketQua` (`.alert.theme-success`) và ẩn lại khi bấm **Nhập lại**.

## Công nghệ sử dụng
- HTML5
- CSS3 / Bootstrap 6 (`6.0.0-alpha.2`)
- JavaScript (DOM Events, HTML5 Validation API)

## Cấu trúc thư mục
```text
ex26/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Cách chạy
1. Mở thư mục `ex26`.
2. Mở tệp `index.html` bằng trình duyệt web (có kết nối Internet để nạp CDN Bootstrap 6).

## Kết quả
Hiển thị biểu mẫu đăng ký CLB Lập trình Web gọn gàng, căn giữa trang và hoạt động kiểm tra/hiển thị kết quả đầy đủ.

## Tác giả
PhNgoc173