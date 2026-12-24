# Exercise 20 - Image Effects Lab with CSS3 & SVG Filter

## 1. Introduction

Bài tập nâng cấp phòng thí nghiệm hiệu ứng ảnh sang chuẩn CSS3 Filter, Transform và SVG Filter hiện đại.

Người dùng có thể bấm vào 13 nút hiệu ứng để áp dụng trực tiếp lên hình ảnh với chuyển động mượt mà.

## 2. Technologies Used

- HTML5: Xây dựng khung ảnh, thanh điều khiển và bộ lọc SVG `<filter id="song">`.
- CSS3: Sử dụng `filter`, `transform`, `transition` và chữ ánh kim bằng `background-clip: text`.
- JavaScript: Lắng nghe sự kiện bấm nút để chuyển đổi hiệu ứng và trạng thái nút đang chọn.

## 3. Folder Structure

```text
ex20/
├── css/
│   └── style.css
├── images/
│   ├── hoahong.gif
├── demo.png
├── js/
│   └── script.js
├── index.html
└── README.md
```

## 4. Features and Interface

- Khung trưng bày ảnh `.khung-anh` nền tối `#1c2226`, bo góc `12px`, hiển thị `images/hoahong.gif` và dòng chữ “Special For You” màu vàng ánh kim.
- Thanh điều khiển `.thanh-nut` gồm 13 nút: Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha.
- Mặc định nút **Gray** (`grayscale(1)`) được chọn.
- Khi bấm nút bất kỳ, nút chuyển sang màu xanh `#0d6efd` và ảnh áp dụng hiệu ứng tương ứng.

## 5. How to Run

1. Mở thư mục repository bằng Visual Studio Code.
2. Truy cập thư mục `ex20` và đặt ảnh `hoahong.gif` vào thư mục `images/`.
3. Mở file `index.html`.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị giao diện bài tập.

## 6. Interface Screenshot

![Giao diện bài tập 20](demo.png)
