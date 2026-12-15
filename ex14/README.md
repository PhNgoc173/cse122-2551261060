# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## 1. Giới thiệu

Xây dựng trang web chuyên đề giới thiệu 6 kỳ quan thiên nhiên nổi bật của Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) hiển thị dưới dạng lưới thẻ trực quan.

## 2. Chức năng

- Hiển thị dải tiêu đề nền xanh lá đậm (`#2E7D32`), chữ vàng tươi (`#FFEB3B`) căn giữa.
- Hiển thị đoạn dẫn nhập chữ xanh đậm (`#1b5e20`), in nghiêng kèm đường kẻ ngăn cách bên dưới.
- Trình bày 6 kỳ quan theo bố cục lưới 3 cột × 2 hàng (`repeat(3, 1fr)`).
- Mỗi thẻ kỳ quan hiển thị hình ảnh cao `150px` (`object-fit: cover`) kèm đường viền nhấn đáy màu xanh lá (`3px solid #2E7D32`), tiêu đề đánh số từ `1.` đến `6.` và đoạn mô tả ngắn gọn.
- Kết xuất danh sách thẻ từ mảng dữ liệu đối tượng JavaScript (hoặc cấu trúc HTML5/CSS Grid chuẩn).

## 3. Công nghệ sử dụng

- **HTML5:** Xây dựng cấu trúc trang web ngữ nghĩa (`<header>`, `<article>`, `<p>`, `<div>`).
- **CSS3 (CSS Grid):** Thiết kế bố cục lưới 3 cột, định dạng thẻ bo góc (`border-radius: 8px`), viền nhấn đáy ảnh và giới hạn khung ảnh chống tràn.
- **JavaScript (ES6+):** Lưu trữ thông tin 6 kỳ quan bằng mảng đối tượng (`Array of Objects`) và kết xuất giao diện thẻ ra DOM.

## 4. Cấu trúc thư mục

```text
ex14/
├── index.html
├── js/
    ├── script.js
├── README.md
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    ├── 6-phong-nha.jpg
── demo.jpg

## 6. Kết quả & Ảnh Demo

Trang web hiển thị đầy đủ dải tiêu đề xanh lá – chữ vàng, đoạn dẫn nhập in nghiêng và lưới 6 thẻ kỳ quan thiên nhiên Việt Nam cân đối, hình ảnh vừa khung không bị tràn.

![Ảnh demo giao diện Bài 14](demo.jpg)

## 7. Tác giả & Liên hệ

- **Tác giả:** Ngoc
- **Số điện thoại / Zalo:** 0989535871
- **Email:** *nhienngoc347@gmail.com*
- **GitHub:** *https://github.com/PhNgoc173/cse122-2551261060*
