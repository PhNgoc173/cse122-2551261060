# Exercise 22 - Light / Dark Theme Toggle with CSS Variables & JS

## 1. Introduction

Bài tập minh họa kỹ thuật chuyển đổi giao diện Sáng / Tối (Dark / Light Theme) hiện đại bằng biến CSS (Custom Properties) và JavaScript.

## 2. Technologies Used

- HTML5: Xây dựng thanh tiêu đề, nút gạt và các thẻ thông tin.
- CSS3: Khai báo bảng màu trong `:root` và ghi đè trong `body.toi`, kết hợp `transition`.
- JavaScript: Thêm/bỏ class `.toi` trên `<body>` khi bấm nút gạt.

## 3. Folder Structure

```text
ex22/
├── css/
│   └── style.css
├── demo.png
├── js/
│   └── script.js
├── index.html
└── README.md
```

## 4. Features and Interface

- Hệ thống biến màu `--nen`, `--chu`, `--the`, `--vien`, `--nhan` cho cả hai chế độ Sáng và Tối.
- Thanh đầu trang `.thanh-dau` gồm tiêu đề “Chế độ Tối / Sáng” và nút gạt hình viên thuốc `.cong-gat` (`64px × 32px`).
- Hiệu ứng chuyển màu nền và chữ mượt mà bằng `transition`.
- Dòng trạng thái cập nhật theo chế độ hiện tại.

## 5. How to Run

1. Mở thư mục repository bằng Visual Studio Code.
2. Truy cập thư mục `ex22`.
3. Mở file `index.html`.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị giao diện bài tập.

## 6. Interface Screenshot

![Giao diện bài tập 22 light theme](demo1.png)

![Giao diện bài tập 22 dark theme](demo2.png)