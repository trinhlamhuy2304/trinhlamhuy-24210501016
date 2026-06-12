# TechEvent BD — Website Đăng ký Sự kiện CNTT

## 1. Thông tin sinh viên
- **Họ tên:** Nguyễn Văn A
- **MSSV:** 49000001
- **Lớp:** CNTT01

## 2. Mô tả dự án
Website giới thiệu và đăng ký sự kiện Công nghệ Thông tin của Khoa CNTT, Đại học Bình Dương — Phân hiệu Cà Mau. Người dùng có thể xem danh sách sự kiện, tìm kiếm, lọc, xem chi tiết qua modal, đăng ký tham gia và quản lý danh sách đăng ký.

## 3. Công nghệ sử dụng
- HTML5 (semantic tags: header, nav, main, section, footer)
- CSS3 (Flexbox, Grid, custom variables, responsive)
- Bootstrap 5.3 (Navbar, Grid, Card, Modal, Table, Badge, Alert, Button)
- JavaScript thuần (DOM, LocalStorage, Validation)
- GitHub Pages

## 4. Chức năng chính
- Hiển thị danh sách 9 sự kiện CNTT từ mảng JavaScript
- Tìm kiếm theo tên sự kiện (real-time)
- Lọc theo danh mục và cấp độ
- Nút reset bộ lọc
- Xem chi tiết sự kiện qua Bootstrap Modal
- Form đăng ký với JavaScript validation (hiển thị lỗi từng field)
- Lưu đăng ký vào LocalStorage (không mất khi reload)
- Danh sách đăng ký với chức năng xóa từng dòng và xóa tất cả
- Responsive: Desktop / Tablet / Mobile
- Active nav link theo trang hiện tại

## 5. Cấu trúc thư mục
```
midterm-project/
├── index.html          # Trang chủ
├── courses.html        # Danh sách sự kiện + tìm kiếm/lọc/modal
├── register.html       # Form đăng ký + validation
├── registrations.html  # Danh sách đăng ký từ LocalStorage
├── assets/
│   ├── css/style.css   # CSS tùy biến
│   ├── js/data.js      # Mảng dữ liệu sự kiện
│   └── js/main.js      # Xử lý DOM, search, filter, modal, validation, LocalStorage
├── README.md
└── AI_USAGE.md
```

## 6. Link 
> GitHub Pages: https://github.com/trinhlamhuy2304/trinhlamhuy-24210501016

7. Ảnh giao diện
_(Thêm ảnh chụp màn hình sau khi hoàn thành deploy)_

 8. Hướng dẫn chạy local
1. Clone repo về máy
2. Mở file `index.html` bằng trình duyệt (Chrome/Firefox)
3. Không cần cài đặt thêm gì, website chạy hoàn toàn bằng HTML/CSS/JS tĩnh
