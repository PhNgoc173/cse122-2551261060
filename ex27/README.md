# Bài 27: Trang sản phẩm du lịch với Card, Dialog & Accordion

## Giới thiệu
Trang **Danh lam thắng cảnh** kết hợp 3 thành phần của **Bootstrap 6 (6.0.0-alpha.2)**: Card, Dialog (`<dialog>`) và Accordion (`<details>`).

## Tính năng
- Lưới 3 thẻ địa danh responsive (`sm:col-6 lg:col-4`, `.row.g-7`) gồm: Hang Sơn Đoòng, Đồng bằng sông Cửu Long, Động Phong Nha.
- Ảnh `.card-img-top` cao `175px`, `object-fit: cover`.
- Khối Accordion `div.accordion.theme-primary#ac` dựng trên `<details class="accordion-item" name="ac">` tự đóng mở lẫn nhau không cần JavaScript.
- Hộp thoại `<dialog class="dialog" id="md">` cập nhật tiêu đề `#mdTitle` và nội dung `#mdBody` động khi lắng nghe sự kiện `show.bs.dialog`.

## Công nghệ sử dụng
- HTML5 (`<dialog>`, `<details>`, `<summary>`)
- CSS3 / Bootstrap 6 (`6.0.0-alpha.2`)
- JavaScript (ES module)

## Cấu trúc thư mục
```text
ex27/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── README.md
```

## Cách chạy
1. Đặt 3 ảnh `2-son-doong.jpg`, `5-mekong.jpg`, `6-phong-nha.jpg` vào thư mục `ex27/images/`.
2. Mở tệp `index.html` bằng trình duyệt web (qua Live Server hoặc HTTP server để chạy ES module).

## Ảnh demo
![Demo Bài 27](demo.png)

## Tác giả
- Họ và tên: Phạm Quốc Tiến
