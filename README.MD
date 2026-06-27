# MyBlog - Full-Stack Personal Blogging Platform

Nền tảng Web App Blog cá nhân Full-stack được xây dựng bằng hệ sinh thái **MERN Stack** (ReactJS, Node.js, ExpressJS, và MongoDB). Hệ thống hỗ trợ quản lý toàn diện nội dung bài viết, lưu trữ tệp tin truyền thông, điều hướng Single Page Application (SPA) mượt mà và quản trị quyền truy cập.

---

## 🚀 Các Tính Năng Cốt Lõi

### Phía Người Dùng (Frontend)
- **Kiến trúc SPA & Định tuyến Tập trung:** Sử dụng `react-router-dom` (v6) xử lý luồng chuyển trang mượt mà không tải lại dữ liệu.
- **Quản lý trạng thái với Context API:** Triển khai `AuthProvider` quản lý trạng thái đăng nhập và phiên làm việc tập trung trên toàn bộ ứng dụng.
- **Xử lý CRUD chi tiết:** Xem danh sách bài viết (`PostList`), đọc chi tiết theo ID động (`PostDetail`), tạo mới (`PostForm`) và chỉnh sửa (`EditPost`).
- **Module mở rộng:** Trang giải trí (`JokePage`) tích hợp API bên thứ ba và trang phản hồi thông tin (`CvReview`).

### Phía Máy Chủ & Dữ Liệu (Backend)
- **RESTful API Kiến trúc Chuẩn:** Hệ thống API Node.js/Express độc lập kết hợp Mongoose ORM để thao tác trực tiếp với cơ sở dữ liệu MongoDB NoSQL.
- **Xử lý tệp tin (Multipart Data):** Tích hợp Middleware `Multer` cấu hình lưu trữ hình ảnh cục bộ, tự động băm tên file bằng Timestamp để chống trùng lặp.
- **Bảo mật và Phân tách Môi trường:** Tách biệt cấu hình nhạy cảm (`MONGODB_URI`, `PORT`) qua tệp `.env`, tích hợp cơ chế kiểm soát chia sẻ tài nguyên `CORS` an toàn.
- **Xác thực Quản trị viên:** API `/api/login` hỗ trợ kiểm tra và cấp quyền vận hành hệ thống.

---

## 🛠️ Công Nghệ Sử Dụng

| Thành phần | Công nghệ / Thư viện chính |
| :--- | :--- |
| **Frontend** | ReactJS, React Router v6, Context API, CSS3 |
| **Backend** | Node.js, ExpressJS, Multer, Cors, Dotenv |
| **Database** | MongoDB, Mongoose ORM |

---

## 📂 Cấu Trúc Thư Mục Dự Án

```text
my-blog/
├── my-blog-frontend/     # Mã nguồn giao diện ReactJS
│   ├── public/           # Tệp tin tĩnh (HTML, Manifest, Robots)
│   └── src/              # Thành phần logic (App.js, Context, Components)
├── my-blog-backend/      # Mã nguồn máy chủ Node.js & Database
│   ├── uploads/          # Thư mục lưu trữ hình ảnh bài viết được tải lên
│   └── server.js         # Điểm khởi chạy Server, cấu hình API & Mongoose
├── .gitignore            # Cấu hình bỏ qua các tệp tin thừa/bảo mật khi đẩy lên Git
└── README.md             # Tài liệu hướng dẫn dự án
💻 Hướng Dẫn Cài Đặt & Chạy Khởi Động
1. Chuẩn bị ở Backend (my-blog-backend)
Di chuyển vào thư mục backend:

Bash
cd my-blog-backend
Cài đặt các gói thư viện phụ thuộc:

Bash
npm install
Tạo một tệp .env nằm trong thư mục my-blog-backend/ và cấu hình các biến môi trường sau:

Đoạn mã
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
Khởi chạy máy chủ Backend:

Bash
node server.js
(Server sẽ chạy tại địa chỉ: http://localhost:5000)

2. Chuẩn bị ở Frontend (my-blog-frontend)
Mở một cửa sổ Terminal mới và di chuyển vào thư mục frontend:

Bash
cd my-blog-frontend
Cài đặt các gói thư viện:

Bash
npm install
Khởi chạy ứng dụng ReactJS:

Bash
npm start
(Ứng dụng sẽ tự động mở tại trình duyệt: http://localhost:3000)

🔒 Ghi Chú Bảo Mật
Các tệp tin cấu hình môi trường chứa mật khẩu, chuỗi kết nối Database (.env) và thư mục thư viện (node_modules) đã được chặn nghiêm ngặt thông qua hệ thống cấu hình .gitignore để tránh rò rỉ dữ liệu lên môi trường Public.