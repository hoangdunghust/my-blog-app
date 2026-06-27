import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './EditPost.css';

function EditPost() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [author, setAuthor] = useState('');
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:5000/api/posts/${id}`)
            .then(response => response.json())
            .then(data => {
                setTitle(data.title);
                setContent(data.content);
                setAuthor(data.author);
                if (data.image) {
                    setPreview(`http://localhost:5000${data.image}`);
                }
                setLoading(false);
            })
            .catch(error => {
                console.error('Lỗi khi lấy dữ liệu bài viết:', error);
                setLoading(false);
            });
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('title', title);
        formData.append('content', content);
        formData.append('author', author);
        if (image) {
            formData.append('image', image);
        }

        try {
            const response = await fetch(`http://localhost:5000/api/posts/${id}`, {
                method: 'PUT',
                body: formData
            });

            if (response.ok) {
                alert('Bài viết đã được cập nhật thành công!');
                navigate(`/posts/${id}`);
            } else {
                alert('Có lỗi xảy ra khi cập nhật bài viết!');
            }
        } catch (error) {
            console.error('Lỗi:', error);
            alert('Không thể kết nối đến server!');
        }
    };

    if (loading) {
        return <div className="edit-loading-message">Đang tải form...</div>;
    }

    return (
        <div className="edit-form-container">
            <h2>Chỉnh Sửa Bài Viết</h2>
            <form onSubmit={handleSubmit}>
                <div className="edit-form-group">
                    <label htmlFor="title">Tiêu đề:</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div className="edit-form-group">
                    <label htmlFor="author">Tác giả:</label>
                    <input
                        type="text"
                        id="author"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        required
                    />
                </div>
                <div className="edit-form-group">
                    <label htmlFor="content">Nội dung:</label>
                    <textarea
                        id="content"
                        rows="10"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        required
                    ></textarea>
                </div>

                <div className="edit-form-group">
                    <label htmlFor="image">Ảnh minh họa:</label>
                    <input
                        type="file"
                        id="image"
                        accept="image/*"
                        onChange={(e) => {
                            setImage(e.target.files[0]);
                            setPreview(URL.createObjectURL(e.target.files[0]));
                        }}
                    />
                </div>

                {preview && (
                    <div className="image-preview">
                        <p>Xem trước ảnh:</p>
                        <img src={preview} alt="preview" style={{ maxWidth: '100%', borderRadius: '8px' }} />
                    </div>
                )}

                <button type="submit">Lưu Thay Đổi</button>
            </form>
        </div>
    );
}

export default EditPost;
