# Exercise 18 - Article "Bông điên điển" & Two-Column Culinary List

## 1. Introduction

Bài tập xây dựng trang bài viết ẩm thực “Bông điên điển – Món ngon mùa nước nổi” kèm hộp chuyên đề “Hương vị miền Nam” bằng HTML5 và CSS3.

Giao diện trình bày bố cục bài báo 2 cột, chữ cái đầu rơi (Drop Cap) và danh sách đặc sản chia thành 2 cột rõ ràng.

## 2. Technologies Used

- HTML5: Xây dựng cấu trúc trang bài viết với `<main>`, `<h1>`, `<div>`, `<aside>`, `<ul>`.
- CSS3: Sử dụng CSS Grid (`2fr 1fr`), pseudo-element `:first-of-type::first-letter` và thuộc tính `columns: 2`.

## 3. Folder Structure

```text
ex18/
├── css/
│   └── style.css
├── images/
│   ├── Dien-dien.jpg
├── image.png
├── index.html
└── README.md
```

## 4. Features and Interface

- Tiêu đề chính 2 dòng màu cam đậm `#E65100` (“Bông điên điển” 30px đậm và dòng phụ `0.6em` nét thường).
- Bố cục bài viết 2 cột tỉ lệ `2fr 1fr`, `gap: 24px`.
- Đoạn văn đầu tiên có chữ cái đầu rơi (Drop Cap) chữ **M** màu `#E65100`, cỡ `3rem`.
- Ảnh `images/Diendien.jpg` ở cột phải bo góc `8px`.
- Hộp `<aside>` “Hương vị miền Nam” viền `2px solid #2E7D32`, nền `#f4fbf4`, chứa 7 đặc sản chia 2 cột.

## 5. How to Run

1. Mở thư mục repository bằng Visual Studio Code.
2. Truy cập thư mục `ex18` và đặt ảnh `Diendien.jpg` vào thư mục `images/`.
3. Mở file `index.html`.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị giao diện bài tập.

## 6. Interface Screenshot

![Giao diện bài tập 18](image.png)
