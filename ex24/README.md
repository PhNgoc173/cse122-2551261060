# Exercise 24 - Professional 3-Plan Pricing Table

## 1. Introduction

Bài tập xây dựng bảng giá khoá học gồm 3 gói dịch vụ (Starter, Pro, Team) bằng HTML5 và CSS3 thuần, không nạp Bootstrap.

## 2. Technologies Used

- HTML5: Xây dựng cấu trúc 3 thẻ gói dịch vụ.
- CSS3: Sử dụng CSS Grid (`repeat(3, 1fr)`), Flexbox dọc trong thẻ và `@media` cho màn hình hẹp.

## 3. Folder Structure

```text
ex24/
├── css/
│   └── style.css
├── demo.png
├── index.html
└── README.md
```

## 4. Features and Interface

- Gói 1 – **Starter** (CƠ BẢN): Giá 0đ, gồm 3 quyền lợi, nút “Bắt đầu”.
- Gói 2 – **Pro** (PHỔ BIẾN NHẤT – `.plan.hot`): Giá 499k/tháng, gồm 4 quyền lợi (có “Bootstrap 6”), viền `2px solid #4f46e5`, nhấc cao `translateY(-10px)`, đổ bóng `rgba(79, 70, 229, 0.22)`, nút “Đăng ký ngay” nền `#4f46e5`.
- Gói 3 – **Team** (NÂNG CAO): Giá 1.2tr/tháng, gồm 3 quyền lợi, nút “Liên hệ”.
- Ba thẻ cao bằng nhau, nút của cả ba thẻ nằm thẳng hàng ở đáy (`flex: 1` cho danh sách quyền lợi).
- Trên màn hình hẹp (`<= 768px`), lưới chuyển thành 1 cột và bỏ `translateY` của gói Pro.

## 5. How to Run

1. Mở thư mục repository bằng Visual Studio Code.
2. Truy cập thư mục `ex24`.
3. Mở file `index.html`.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị giao diện bài tập.

## 6. Interface Screenshot

![Giao diện bài tập 24](demo.png)
