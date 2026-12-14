
# Bài 13 - Đồng hồ điện tử thời gian thực (setInterval)

## 1. Thông tin bài tập

- Môn học: Phát triển ứng dụng Web cơ bản.
- Bài tập: Bài 13.
- Công nghệ: HTML5, CSS3, JavaScript.
- Tệp chính: `index.html`.

## 2. Mô tả

Xây dựng trang đồng hồ điện tử hiển thị thời gian thực theo định dạng giờ:phút:giây, kết hợp lời chào theo thời gian trong ngày.

## 3. Chức năng

- Hiển thị giờ, phút và giây bằng 6 chữ số.
- Hiển thị đồng hồ theo thời gian hệ thống.
- Hai dấu hai chấm nhấp nháy.
- Tự động cập nhật thời gian mỗi giây.
- Hiển thị lời chào theo buổi sáng, chiều và tối.
- Thiết kế chữ số LED 7 thanh bằng CSS.

## 4. Kiến thức sử dụng

- Đối tượng `Date`.
- `setInterval()`.
- `getHours()`.
- `getMinutes()`.
- `getSeconds()`.
- `padStart()`.
- `querySelectorAll()`.
- `classList.add()`.
- `classList.remove()`.

## 5. Cấu trúc thư mục

```text
ex13/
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
4. Quan sát đồng hồ tự động cập nhật thời gian mỗi giây.

## 7. Kết quả

Hoàn thành đồng hồ điện tử hiển thị thời gian thực, có hiệu ứng dấu hai chấm nhấp nháy và lời chào thay đổi theo thời gian trong ngày.
