
# Bài 12 - Ứng dụng in lịch tờ theo Ngày - Tháng - Năm

## 1. Thông tin bài tập

- Môn học: Phát triển ứng dụng Web cơ bản.
- Bài tập: Bài 12.
- Công nghệ: HTML5, CSS3, JavaScript.
- Tệp chính: `index.html`.

## 2. Mô tả

Xây dựng trang lịch vạn niên mô phỏng tờ lịch truyền thống, kết hợp biểu mẫu tra cứu ngày, tháng, năm.

## 3. Chức năng

- Hiển thị năm, tháng, ngày và thứ trong tuần.
- Hiển thị lời chào theo buổi dựa trên giờ hệ thống.
- Cho phép nhập ngày, tháng, năm để tra cứu.
- Kiểm tra tính hợp lệ của ngày tháng năm.
- Cập nhật nội dung tờ lịch ngay khi nhấn nút "In lịch".
- Không tải lại trang khi gửi biểu mẫu.

## 4. Kiến thức sử dụng

- Đối tượng `Date`.
- `Intl.DateTimeFormat("vi-VN")`.
- `addEventListener()`.
- Sự kiện `submit`.
- `preventDefault()`.
- Xử lý và kiểm tra dữ liệu nhập.

## 5. Cấu trúc thư mục

```text
ex12/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## 6. Cách chạy chương trình

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Mở file `index.html`.
3. Nhấn chuột phải và chọn Open with Live Server.
4. Nhập ngày, tháng, năm và nhấn nút "In lịch" để tra cứu.

## 7. Kết quả

Hoàn thành trang lịch vạn niên có khả năng hiển thị và tra cứu ngày tháng năm, xác định thứ trong tuần và lời chào theo buổi.
