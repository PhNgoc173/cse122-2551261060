# Bài 05 - Công ty Hoa tươi Nhân Ái

## 1. Introduction

Bài tập xây dựng trang giới thiệu thông tin cho **Công ty Hoa tươi Nhân Ái** gồm phần giới thiệu chung và thông tin liên hệ.

Trang web sử dụng bố cục 2 cột bằng CSS Grid kết hợp danh sách không thứ tự với nhiều kiểu ký hiệu đầu dòng khác nhau.

## 2. Technologies Used

- HTML5
- CSS3 (CSS Grid)
- Visual Studio Code

## 3. Folder Structure

```text
ex05/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── Rose.gif
```

## 4. Features and Interface

- Tiêu đề chính màu hồng đậm căn giữa trên khung trang tối đa `720px`.
- Bố cục 2 cột (`.bo-cuc-2-cot`) bằng CSS Grid: cột trái hiển thị ảnh hoa hồng (`Rose.gif`), cột phải hiển thị nội dung.
- Các đề mục *1. Giới thiệu* và *2. Liên hệ* được làm nổi bật bằng nhãn nền hồng nhạt (`.nhan-muc`).
- Danh sách phần Giới thiệu dùng ký hiệu ô vuông (`list-style-type: square`), phần Liên hệ dùng ký hiệu vòng tròn (`list-style-type: circle`).
- Hiển thị dòng thông tin bản quyền ở cuối cột nội dung.

## 5. How to Run

1. Mở repository `cse122-2551261060` bằng Visual Studio Code.
2. Mở thư mục `ex05`.
3. Mở file `index.html`.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị giao diện bài tập.
