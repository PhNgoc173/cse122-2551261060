# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Giới thiệu
Ứng dụng Danh sách việc cần làm (To-do App) xây dựng bằng HTML5, CSS3 và JavaScript thuần, quản lý mảng trạng thái công việc và thao tác DOM.

## Tính năng
- Thêm công việc mới qua nút **Thêm** hoặc phím **Enter** bằng thẻ `<form class="thanh-nhap">`.
- Đánh dấu hoàn thành / chưa hoàn thành khi bấm vào dòng công việc hoặc ô vuông `.o-kiem` (tô tím `#6d28d9`, chữ gạch ngang `line-through` màu `#9ca3af`).
- Xoá công việc khỏi danh sách bằng nút **Xoá** (`.nut-xoa`).
- Tự động cập nhật dòng thống kê `Còn X việc chưa hoàn thành` trong `.chan-trang`.

## Công nghệ sử dụng
- HTML5 (`<article>`, `<header>`, `<form>`, `<ul>`, `<li>`)
- CSS3
- JavaScript (DOM, Array)

## Cấu trúc thư mục
```text
bai-16/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
## Cách chạy
Mở thư mục ex16.

Mở tệp index.html bằng trình duyệt web.

## Kết quả
Hiển thị khung ứng dụng rộng 600px, nền #FFFFFF, bo góc 12px, thanh tiêu đề #6d28d9, danh sách công việc có chức năng thêm, đánh dấu hoàn thành, xoá và bộ đếm tự động.