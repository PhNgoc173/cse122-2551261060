# Bài 02 - Hành trình Trung Hoa

## 1. Introduction

Bài tập xây dựng trang banner giới thiệu tour du lịch khám phá Trung Hoa của Công ty du lịch Hoàn Mỹ.

Trang web kết hợp hình ảnh nổi bên phải văn bản, nền chuyển sắc (linear-gradient) và bố cục thích ứng cơ bản cho màn hình nhỏ.

## 2. Technologies Used

- HTML5
- CSS3
- Visual Studio Code

## 3. Folder Structure

```text
ex02/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── greatwall.jpg
```

## 4. Features and Interface

- Khung nội dung `.banner` sử dụng nền chuyển sắc vàng đồng (`linear-gradient`) cùng hiệu ứng đổ bóng.
- Tiêu đề *“Bất đáo Trường Thành phi hảo hán”…* căn giữa với hiệu ứng `text-shadow`.
- Hình ảnh Vạn Lý Trường Thành (`.anh-noi`) đặt nổi bên phải (`float: right`) có viền trắng mờ và bo góc.
- Các đoạn văn giới thiệu Bắc Kinh, Thượng Hải và Hàng Châu được căn đều hai bên (`text-align: justify`).
- Hỗ trợ `@media screen and (max-width: 600px)` để điều chỉnh kích thước khung và chữ trên màn hình nhỏ.

## 5. How to Run

1. Mở repository `cse122-2551261060` bằng Visual Studio Code.
2. Mở thư mục `ex02`.
3. Mở file `index.html`.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị giao diện bài tập.
