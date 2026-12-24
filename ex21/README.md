# Exercise 21 - Four-Area Portal Layout with CSS Grid Areas

## 1. Introduction

Bài tập xây dựng bố cục cổng thông tin 4 vùng thay thế thẻ `<frameset>` cũ bằng `grid-template-areas` trong CSS3.

Giao diện đáp ứng (responsive), tự động gộp về 1 cột trên thiết bị di động.

## 2. Technologies Used

- HTML5: Xây dựng các vùng ngữ nghĩa `<header>`, `<nav>`, `<main>`, `<aside>`.
- CSS3: Sử dụng `grid-template-areas`, `linear-gradient` và `@media`.

## 3. Folder Structure

```text
ex21/
├── css/
│   └── style.css
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   ├── Qcao02.gif
├── demo.png
├── index.html
└── README.md
```

## 4. Features and Interface

- Vùng Banner (`grid-area: banner`) kéo dài 3 cột, nền đỏ `#C62828` kết hợp `Nen_banner.jpg`, logo `LogoTT.gif` và tiêu đề “Hệ thống bài tập Lập trình Web”.
- Vùng Menu dọc bên trái (`grid-area: menu`, rộng `200px`), nền chuyển sắc `#C62828 → #8E0000`, gồm 4 mục liên kết.
- Vùng Nội dung chính (`grid-area: main`) hiển thị tiêu đề, thanh phụ và khung nội dung bài tập.
- Vùng Quảng cáo (`grid-area: qc`) hiển thị `Qcao01.gif` và `Qcao02.gif`.
- Quy tắc `@media (max-width: 768px)` gộp bố cục về 1 cột.

## 5. How to Run

1. Mở thư mục repository bằng Visual Studio Code.
2. Truy cập thư mục `ex21` và đặt đủ 4 ảnh (`LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif`) vào thư mục `images/`.
3. Mở file `index.html`.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị giao diện bài tập.

## 6. Interface Screenshot

![Giao diện bài tập 21](demo.png)
