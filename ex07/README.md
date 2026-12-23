# Bài 07 - Trang chương trình khuyến mãi dầu gội Double Rich

## 1. Introduction

Bài tập xây dựng tờ rơi điện tử giới thiệu chương trình khuyến mãi **Tỏa sáng cùng Double Rich** của sản phẩm dầu gội dưỡng tóc mới.

Trang web sử dụng CSS Grid để chia bố cục tiêu đề, dải phụ và 2 cột nội dung có vạch ngăn dọc ở giữa, đồng thời hỗ trợ responsive trên màn hình nhỏ.

## 2. Technologies Used

- HTML5
- CSS3 (CSS Grid, Media Queries)
- Visual Studio Code

## 3. Folder Structure

```text
ex07/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── DoubleRich.jpe
```

## 4. Features and Interface

- Khung khuyến mãi `.khung-km` căn giữa trên nền xám, có hiệu ứng đổ bóng nổi bật.
- Phần đầu gồm thanh `<header>` nền đỏ chữ trắng và dải phụ `.dai-phu` nền hồng nhạt chữ đỏ.
- Bố cục nội dung chia 2 cột ngăn cách bởi đường kẻ dọc `.vach-ngan`:
  - Cột phải trình bày *Sản phẩm khuyến mãi* (kèm ảnh chai dầu gội `DoubleRich.jpe` thả nổi bên phải) và *Đối tượng tham gia*.
  - Cột trái trình bày *Cách thức nhận giải* cho các hạng mục giải thưởng.
- Các đề mục sử dụng dấu đầu dòng hình vuông màu đỏ, danh sách chi tiết dùng dấu vòng tròn.
- Hỗ trợ responsive (`@media (max-width: 650px)`) tự động chuyển sang bố cục 1 cột trên thiết bị di động.

## 5. How to Run

1. Mở repository `cse122-2551261060` bằng Visual Studio Code.
2. Mở thư mục `ex07`.
3. Mở file `index.html`.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị giao diện bài tập.
