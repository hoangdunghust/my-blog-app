// my-blog-backend/server.js
// my-blog-backend/server.js
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

// Kết nối đến MongoDB
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log('Kết nối MongoDB thành công!');
}).catch(err => {
    console.error('Lỗi kết nối MongoDB:', err);
});

// Cấu hình lưu trữ ảnh
const path = require('path');
const multer = require('multer');

// Cấu hình multer (lưu ảnh vào thư mục uploads/)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Thư mục lưu ảnh
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Tên file duy nhất
    }
});
const upload = multer({ storage });

// Cho phép truy cập file tĩnh trong thư mục uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Định nghĩa Schema và Model cho bài viết
const postSchema = new mongoose.Schema({
    title: String,
    content: String,
    author: String,
    image: String,
    date: { type: Date, default: Date.now }
});
const Post = mongoose.model('Post', postSchema);

// ---- API Dành cho Bài Viết ----
// Lấy tất cả bài viết
app.get('/api/posts', async (req, res) => {
    try {
        const posts = await Post.find().sort({ date: -1 }); // Sắp xếp theo ngày mới nhất
        res.json(posts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Lấy một bài viết cụ thể theo ID
app.get('/api/posts/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: 'Không tìm thấy bài viết' });
        }
        res.json(post);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Tạo một bài viết mới
app.post('/api/posts', upload.single('image'), async (req, res) => {
    const post = new Post({
        title: req.body.title,
        content: req.body.content,
        author: req.body.author,
        image: req.file ? `/uploads/${req.file.filename}` : null
    });

    try {
        const newPost = await post.save();
        res.status(201).json(newPost);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


// Chỉnh sửa một bài viết
app.put('/api/posts/:id', upload.single('image'), async (req, res) => {
    try {
        const { title, content, author } = req.body;
        const updateData = { title, content, author };

        // Nếu có file ảnh upload lên thì thêm vào
        if (req.file) {
            updateData.image = `/uploads/${req.file.filename}`;
        }

        const updatedPost = await Post.findByIdAndUpdate(
    req.params.id,
    { $set: updateData },
    { new: true }
);


        if (!updatedPost) {
            return res.status(404).json({ message: 'Không tìm thấy bài viết' });
        }
        res.json(updatedPost);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


// Xóa một bài viết
app.delete('/api/posts/:id', async (req, res) => {
    try {
        const deletedPost = await Post.findByIdAndDelete(req.params.id);
        if (!deletedPost) {
            return res.status(404).json({ message: 'Không tìm thấy bài viết' });
        }
        res.json({ message: 'Bài viết đã được xóa thành công' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ---- API Đăng nhập đơn giản ----
// Lưu ý: Trong thực tế, bạn sẽ dùng một thư viện như JWT để xử lý xác thực
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    // Kiểm tra tên người dùng và mật khẩu đơn giản
    // Dùng hardcode để demo, không nên dùng trong thực tế!
    if (username === 'admin' && password === '123456') {
        res.json({ success: true, username: 'admin' });
    } else {
        res.status(401).json({ success: false, message: 'Sai tên đăng nhập hoặc mật khẩu' });
    }
});


app.listen(PORT, () => console.log(`Server đang chạy trên cổng ${PORT}`));