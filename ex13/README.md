
# Bài 13: Đồng hồ điện tử thời gian thực

## 1. Giới thiệu

Xây dựng đồng hồ điện tử hiển thị thời gian thực theo định dạng giờ:phút:giây (hh:mm:ss).

## 2. Chức năng

- Hiển thị giờ, phút và giây theo thời gian hệ thống.
- Sử dụng ảnh GIF để hiển thị từng chữ số.
- Sử dụng ảnh GIF làm dấu hai chấm ngăn cách.
- Tự động cập nhật thời gian mỗi giây.
- Hiển thị lời chào theo thời gian trong ngày.

## 3. Công nghệ sử dụng

- HTML: Xây dựng cấu trúc trang web.
- CSS: Thiết kế giao diện đồng hồ.
- JavaScript: Xử lý thời gian và cập nhật đồng hồ.
- setInterval(): Tự động cập nhật đồng hồ mỗi giây.
- Date: Lấy thời gian hiện tại của hệ thống.
- Math.floor(): Tách chữ số hàng chục.
- Phép chia lấy dư (%): Tách chữ số hàng đơn vị.

## 4. Cấu trúc thư mục

```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif
    ├── 01.gif
    ├── ...
    ├── 09.gif
    └── haicham.gif
```

## 5. Cách chạy chương trình

1. Mở thư mục ex13 bằng Visual Studio Code.
2. Kiểm tra các ảnh GIF trong thư mục images.
3. Mở file index.html.
4. Chạy bằng Live Server trên trình duyệt.

## 6. Kết quả

Trang web hiển thị đồng hồ điện tử với nền đen, các chữ số GIF, dấu hai chấm và lời chào theo giờ hệ thống.
