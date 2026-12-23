# Bài 15 - Máy tính bỏ túi

## 1. Introduction

Bài tập xây dựng ứng dụng **Máy tính bỏ túi** hoạt động trực tiếp trên trình duyệt web với giao diện nền tối hiện đại.

Trang web sử dụng HTML, CSS Grid để bố trí bàn phím và JavaScript để xử lý nhập liệu, tính toán biểu thức số học và kiểm tra lỗi.

## 2. Technologies Used

- HTML5
- CSS3 (Flexbox, CSS Grid)
- JavaScript (DOM Events)
- Visual Studio Code

## 3. Folder Structure

```text
ex15/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## 4. Features and Interface

- Giao diện máy tính nền tối căn giữa màn hình, bo góc và đổ bóng nổi bật.
- Màn hình hiển thị 2 dòng: dòng trên hiển thị biểu thức phép tính (`#phepTinh`), dòng dưới hiển thị kết quả (`#ketQua`) bằng font monospace màu xanh lá.
- Bàn phím bố trí theo lưới 4 cột bằng CSS Grid gồm các nút số (`0`–`9`, `.`), dấu ngoặc `(`, `)`, các phép tính (`+`, `−`, `×`, `÷`), nút xóa `C` và nút tính kết quả `=`.
- Phân tách màu nút rõ ràng theo chức năng (nút số, nút phép tính, nút xóa màu đỏ, nút bằng màu xanh lá) kèm hiệu ứng hover và nhấn.
- Sử dụng Event Delegation trên `#banPhim` để xử lý sự kiện click gọn gàng.
- Chuẩn hóa và kiểm tra hợp lệ biểu thức trước khi tính toán, đồng thời bắt lỗi chia cho 0 hoặc cú pháp sai để hiển thị thông báo `Lỗi`.

## 5. How to Run

1. Mở repository `cse122-2551261060` bằng Visual Studio Code.
2. Mở thư mục `ex15`.
3. Mở file `index.html`.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị giao diện bài tập.
