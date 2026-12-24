# Exercise 23 - Art Photo Gallery with Hover Zoom Effect

## 1. Introduction

Bài tập xây dựng thư viện ảnh gồm 6 danh thắng xếp trên lưới 3 cột với hiệu ứng phóng to mượt mà khi rê chuột (Hover Zoom) và lớp phủ chú thích bằng CSS3.

## 2. Technologies Used

- HTML5: Xây dựng lưới ảnh và chú thích.
- CSS3: Sử dụng CSS Grid (`repeat(3, 1fr)`), `overflow: hidden`, `transform: scale(1.12)`, `position: absolute` và `linear-gradient`.

## 3. Folder Structure

```text
ex23/
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
├── demo.png
├── index.html
└── README.md
```

## 4. Features and Interface

- Lưới ảnh 3 cột gồm 6 bức ảnh danh thắng.
- Mỗi ô `.o-anh` bo góc `12px`, đổ bóng mềm, ảnh cao `180px` (`object-fit: cover`).
- Lớp phủ `.lop-phu` nền chuyển sắc từ trong suốt sang tối ở đáy mỗi ảnh.
- Khi rê chuột vào `.o-anh`, ảnh phóng to mượt mà với `scale(1.12)`.

## 5. How to Run

1. Mở thư mục repository bằng Visual Studio Code.
2. Truy cập thư mục `ex23` và đặt đủ 6 ảnh (`1-vinh-ha-long.jpg` đến `6-phong-nha.jpg`) vào thư mục `images/`.
3. Mở file `index.html`.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị giao diện bài tập.

## 6. Interface Screenshot

![Giao diện bài tập 23](demo.png)
