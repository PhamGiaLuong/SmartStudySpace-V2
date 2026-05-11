# HỆ THỐNG QUẢN LÝ VÀ ĐẶT CHỖ KHÔNG GIAN TỰ HỌC THÔNG MINH (S3-MRS v2)

Đây là phiên bản làm mới (refactor) của dự án môn học **Công nghệ Phần mềm (CO3001)** thuộc Khoa Khoa học và Kỹ thuật Máy tính, Trường Đại học Bách khoa - ĐHQG TP.HCM.

Dự án xây dựng một hệ thống nền tảng web nhằm đáp ứng nhu cầu ngày càng tăng về tự học, nghiên cứu và học nhóm của sinh viên. Hệ thống này giúp sinh viên dễ dàng tìm kiếm, đặt chỗ và sử dụng các không gian học tập, đồng thời cho phép ban quản lý tối ưu hóa việc sử dụng và quản lý tài nguyên của nhà trường. Hệ thống được thí điểm cho các không gian tại các tòa nhà H1, H2, H3 và H6.

## 🏛️ Kiến trúc & Công nghệ sử dụng

Hệ thống được chuyển đổi sang kiến trúc **Decoupled (Backend API & Frontend SPA độc lập)** nhằm tăng cường hiệu năng, khả năng mở rộng và dễ dàng bảo trì.

### 💻 Công nghệ Front-end (Client-side)

* **Framework/Thư viện:** ReactJS sử dụng TypeScript.
* **Build Tool:** Vite (tối ưu hóa tốc độ khởi tạo và build).
* **UI/UX & Styling:** Material UI.
* **Giao tiếp Dữ liệu:** Axios / React Query để gọi RESTful API.

### ⚙️ Công nghệ Back-end (Server-side)

* **Ngôn ngữ:** Go (Golang).
* **Framework:** Gin (hoặc Echo) để xây dựng RESTful API hiệu năng cao.
* **Cơ sở dữ liệu:** PostgreSQL.
* **ORM:** GORM (tương tác với database) hoặc sqlc.
* **Bảo mật & Xác thực:** JWT (JSON Web Token) kết hợp mô phỏng xác thực tập trung **HCMUT_SSO**.

## 🚀 Tính năng chính

Hệ thống phân chia chức năng dựa trên 4 vai trò chính:

### 👑 Quản trị viên (Admin)

Bao gồm tất cả quyền của Nhân viên quản lý, và bổ sung:

* **Quản lý không gian học tập:** Thêm, xóa, hoặc cập nhật thông tin và trạng thái của các phòng học (ví dụ: đang hoạt động, bảo trì).
* **Quản lý tài khoản:** Quản lý toàn bộ tài khoản người dùng và nhân viên, bao gồm cấp phân quyền và xử lý vi phạm.
* **Quản lý sự cố & Bảo trì:** Tiếp nhận và xử lý các báo cáo sự cố liên quan đến hệ thống và cơ sở vật chất.

### 👥 Nhân viên quản lý (Staff)

Bao gồm tất cả quyền của Người dùng, và bổ sung:

* **Quản lý thông báo chung:** Tạo, chỉnh sửa, và đăng các thông báo chung lên hệ thống.
* **Quản lý báo cáo hoạt động:** Tiếp nhận, xem, và phản hồi các báo cáo sự cố từ người dùng.
* **Quản lý đặt phòng:** Xem, thay đổi, hoặc hủy các yêu cầu đặt phòng của người dùng khi cần thiết.

### 👨‍🎓 Người dùng (User - Sinh viên/Giảng viên)

Sau khi đăng nhập:

* **Đặt phòng:** Tìm kiếm và đặt chỗ cho các loại phòng (cá nhân, học đôi, học nhóm) theo thời gian thực.
* **Check-in:** Xác nhận nhận phòng bằng cách quét mã QR.
* **Xem lịch sử:** Xem lại lịch sử các phòng đã đặt và trạng thái (đã dùng, đã hủy,...).
* **Gửi báo cáo:** Gửi phản hồi hoặc báo cáo sự cố (về thiết bị, không gian,...) cho ban quản lý.
* **Diễn đàn (Forum):** Tham gia diễn đàn, đăng bài, và phản hồi các bài viết của người dùng khác.
* **Nhận thông báo:** Nhận thông báo về trạng thái đặt phòng (xác nhận, nhắc nhở, hủy).

### 👤 Khách (Guest)

Người dùng chưa đăng nhập:

* **Xem trạng thái phòng:** Xem được trạng thái (trống, đang sử dụng) của các không gian học tập.
* **Xem thông báo chung:** Đọc các thông báo chung từ ban quản lý.

---

## 📁 Cấu trúc dự án (Monorepo)

```text
s3-mrs-v2/
├── backend/            # Chứa mã nguồn Go (API, Models, Database config)
├── frontend/           # Chứa mã nguồn React TypeScript (UI, State management)
├── docs/               # Tài liệu thiết kế API, Database Schema
├── .gitignore
└── README.md

```

---

## 🛠️ HƯỚNG DẪN CÀI ĐẶT ỨNG DỤNG (Local Development)

### Yêu cầu môi trường

* **Go:** Phiên bản 1.20 trở lên.
* **Node.js:** Phiên bản 18+ (khuyến nghị dùng bản LTS).
* **PostgreSQL:** Đã cài đặt và đang chạy ở máy local (hoặc sử dụng URI của DB trên cloud như Supabase/Neon).

### Bước 1: Khởi tạo Database

1. Mở PostgreSQL và tạo một database mới: `CREATE DATABASE s3_mrs_v2;`
2. Tạo file `.env` trong thư mục `/backend` và cấu hình chuỗi kết nối DB:
```env
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=s3_mrs_v2
DB_PORT=5432
JWT_SECRET=your_secret_key

```



### Bước 2: Khởi động Backend (Go)

Mở terminal, di chuyển vào thư mục backend và chạy server:

```bash
cd backend
go mod tidy       # Cải đặt các thư viện cần thiết
go run cmd/main.go # Khởi chạy API Server (mặc định tại http://localhost:8080)

```

### Bước 3: Khởi động Frontend (React)

Mở một terminal mới, di chuyển vào thư mục frontend:

```bash
cd frontend
npm install       # Cài đặt các Node modules
npm run dev       # Khởi chạy giao diện web

```

Truy cập ứng dụng Web tại địa chỉ hiển thị trên terminal (thường là `http://localhost:5173`).

---

## 🔑 Trải nghiệm ứng dụng bằng tài khoản Demo

Để kiểm thử nhanh các phân quyền, bạn có thể sử dụng các tài khoản có sẵn dưới đây:

* **Quản trị viên (Admin)**
* ID: `250000`
* Mật khẩu: `admin0`


* **Nhân viên quản lý (Staff)**
* ID: `251000`
* Mật khẩu: `staff0`


* **Sinh viên (Student)**
* BKNetID: `2510322`
* Mật khẩu: `khach`
