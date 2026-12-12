# Bài 25: Trang du lịch với Navbar & Grid

## 1. Giới thiệu
Xây dựng trang web giới thiệu các địa điểm du lịch nổi tiếng tại Việt Nam với tên gọi **CSE.TLU Travel**, sử dụng thư viện Bootstrap 5.3.

Trang web có giao diện đơn giản, hiện đại và hỗ trợ hiển thị Responsive trên nhiều kích thước màn hình.

## 2. Công nghệ sử dụng
- HTML5: Xây dựng cấu trúc trang web.
- CSS3: Tùy chỉnh giao diện.
- Bootstrap 5.3: Thiết kế Navbar, Grid System, Card, Button và Responsive.
- Bootstrap CDN: Nhúng thư viện Bootstrap vào trang web.

## 3. Cấu trúc thư mục

```text
Bai25_DuLich/
│
├── index.html
├── README.md
│
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## 4. Nội dung giao diện

### 4.1. Thanh điều hướng (Navbar)
- Sử dụng `navbar navbar-expand-lg navbar-dark bg-primary`.
- Hiển thị thương hiệu CSE.TLU Travel.
- Gồm 4 mục: Trang chủ, Điểm đến, Tour và Liên hệ.
- Hỗ trợ menu thu gọn trên màn hình nhỏ.

### 4.2. Khối giới thiệu (Hero Banner)
- Tiêu đề: Khám phá Việt Nam.
- Nội dung giới thiệu các kỳ quan thiên nhiên.
- Nút Đặt tour ngay.
- Sử dụng các lớp Bootstrap: `container`, `p-4`, `bg-white`, `rounded-3`, `shadow-sm`, `text-center`.

### 4.3. Danh sách địa điểm du lịch
Sử dụng hệ thống lưới Bootstrap 12 cột (`row`, `col-12`, `col-md-4`) để hiển thị 3 địa điểm:

| Địa điểm | Nội dung |
|---|---|
| Vịnh Hạ Long | Di sản thiên nhiên thế giới |
| Thác Bản Giốc | Thác nước nổi tiếng tại Cao Bằng |
| Fansipan | Nóc nhà Đông Dương |

Mỗi địa điểm được trình bày bằng một Card gồm:
- Hình ảnh.
- Tên địa điểm.
- Nội dung mô tả.
- Nút Xem thêm.

### 4.4. Chân trang (Footer)
- Sử dụng nền tối `bg-dark`.
- Chữ trắng `text-white`.
- Căn giữa nội dung bằng `text-center`.
- Hiển thị thông tin CSE.TLU và năm 2026.

## 5. Responsive
Trang web sử dụng Bootstrap Grid System để tự động thay đổi bố cục:

- Màn hình nhỏ: 3 địa điểm hiển thị thành 1 cột.
- Màn hình từ 768px trở lên: 3 địa điểm hiển thị thành 3 cột.
- Navbar tự động thu gọn trên màn hình nhỏ.

## 6. Hướng dẫn chạy chương trình
1. Mở thư mục dự án bằng Visual Studio Code.
2. Kiểm tra các file HTML và thư mục hình ảnh.
3. Cài đặt tiện ích Live Server trong VS Code.
4. Mở file `index.html`.
5. Nhấn chuột phải và chọn **Open with Live Server**.

## 7. Kết quả
Hoàn thành trang web giới thiệu du lịch CSE.TLU Travel bằng Bootstrap 5.3, đáp ứng các yêu cầu về Navbar, Hero Banner, hệ thống lưới 12 cột, Card và Responsive.
