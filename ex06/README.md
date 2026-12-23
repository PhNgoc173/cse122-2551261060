# Bài 06 - Các món ngon Hà Nội

## 1. Introduction

Bài tập xây dựng trang web giới thiệu danh sách **Các món ngon Hà Nội** dưới dạng bảng dữ liệu kết hợp hình ảnh minh họa.

Trang web sử dụng bảng HTML (`<table>`) cùng CSS để định dạng hàng xen kẽ màu sắc (zebra striping) và bố cục 2 cột bằng CSS Grid.

## 2. Technologies Used

- HTML5
- CSS3 (CSS Grid)
- Visual Studio Code

## 3. Folder Structure

```text
ex06/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Bat.gif
    └── Bat.jpg
```

## 4. Features and Interface

- Nền trang màu kem ấm kết hợp tiêu đề chính màu cam nổi bật căn giữa.
- Bố cục 2 cột (`.bo-cuc`) gồm hình ảnh minh họa món ăn bên trái và bảng danh sách bên phải.
- Bảng dữ liệu gồm 2 cột (*STT* và *Tên món ăn*) liệt kê 8 món đặc sản nổi tiếng.
- Hàng tiêu đề `<thead>` có nền cam, chữ trắng in đậm; cột *STT* được căn giữa.
- Các hàng dữ liệu trong `<tbody>` tô màu nền xen kẽ (`nth-child(odd)` và `nth-child(even)`) kèm hiệu ứng đổ bóng cho bảng.

## 5. How to Run

1. Mở repository `cse122-2551261060` bằng Visual Studio Code.
2. Mở thư mục `ex06`.
3. Mở file `index.html`.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị giao diện bài tập.
