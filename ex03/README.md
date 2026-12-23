# Bài 03 - Vịnh Hạ Long - Kỳ quan thiên nhiên thế giới

## 1. Introduction

Bài tập xây dựng trang bài viết giới thiệu về **Vịnh Hạ Long** – Di sản thiên nhiên thế giới tại Quảng Ninh.

Trang web áp dụng bố cục bài báo với phần sapo nổi bật, hình ảnh minh họa thả nổi và hiệu ứng chữ cái đầu dòng (Drop Cap).

## 2. Technologies Used

- HTML5
- CSS3
- Visual Studio Code

## 3. Folder Structure

```text
ex03/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── vinh-ha-long.jpg
```

## 4. Features and Interface

- Nền toàn trang sử dụng hiệu ứng chuyển sắc xanh biển (`linear-gradient`) kết hợp Flexbox căn giữa khung bài viết.
- Khung bài viết `.bai-viet` có nền trắng mờ, bo góc và đổ bóng nhẹ.
- Phần mở đầu (`.sapo`) in nghiêng, chữ trắng trên nền xanh đậm nổi bật.
- Hình ảnh Vịnh Hạ Long (`.anh-noi`) căn nổi bên phải nội dung bài viết.
- Áp dụng pseudo-element `p.than-bai::first-letter` để phóng to chữ cái đầu của từng đoạn thân bài.

## 5. How to Run

1. Mở repository `cse122-2551261060` bằng Visual Studio Code.
2. Mở thư mục `ex03`.
3. Mở file `index.html`.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị giao diện bài tập.
