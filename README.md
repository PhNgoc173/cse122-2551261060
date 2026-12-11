# BÀI 08 - CỔNG THÔNG TIN CHUYÊN MỤC “AI? CÁI GÌ? Ở ĐÂU?”

## 1. Giới thiệu
Bài thực hành xây dựng trang cổng thông tin có tiêu đề “Ai? Cái gì? Ở đâu?”, gồm menu chuyên mục ở bên trái và vùng nội dung chính ở bên phải.

## 2. Yêu cầu và nội dung thực hiện
- Tạo trang `index.html` bằng HTML5.
- Bố cục gồm hai vùng: Sidebar Menu và nội dung chính.
- Sidebar bên trái gồm các liên kết neo đến các chuyên mục:
  - Tình yêu và gia đình
  - Sức khỏe
  - Du lịch
  - Ẩm thực
  - Âm nhạc
- Vùng nội dung chính trình bày các chuyên mục với tiêu đề nền xanh, chữ trắng.
- Mỗi bài viết gồm tiêu đề, đoạn tóm tắt và hình ảnh minh họa.
- Bổ sung liên kết “Về đầu trang” ở cuối chuyên mục.
- Sử dụng `scroll-behavior: smooth` để tạo hiệu ứng cuộn mượt.

## 3. Công nghệ sử dụng
- HTML5
- CSS3
- CSS Grid và Flexbox
- Liên kết neo nội bộ (`href="#..."`)
- Media Query để điều chỉnh giao diện trên màn hình nhỏ

## 4. Cấu trúc thư mục
```text
ex08/
├── index.html
├── style.css
└── images/
    ├── traucau.jpe
    ├── comtrua.jpg
    ├── Suc_khoe_03.jpe
    ├── nosmoke.png
    ├── Am_thuc.jpe
    ├── nhac_thieu_nhi.jpg
    └── Nhac_dan_ca.jpe
```

## 5. Hướng dẫn chạy chương trình
1. Mở thư mục `ex08` bằng Visual Studio Code.
2. Mở file `index.html`.
3. Chạy bằng Live Server hoặc mở trực tiếp file HTML trên trình duyệt.
4. Chọn các mục ở Sidebar để chuyển đến chuyên mục tương ứng.

## 6. Lưu ý
- Đặt ảnh được cung cấp vào thư mục `images`.
- Tên ảnh trong thư mục phải trùng với đường dẫn được khai báo trong `index.html`, bao gồm cả chữ hoa và chữ thường.
- Đề bài có chuyên mục Du lịch nhưng danh sách tài nguyên ảnh được nêu trong đề không chỉ rõ ảnh riêng cho mục này. Nếu sử dụng ảnh khác, hãy cập nhật đường dẫn tương ứng trong HTML.
