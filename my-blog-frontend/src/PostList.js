// my-blog-frontend/src/PostList.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './PostList.css';

function PostList() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('http://localhost:5000/api/posts')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Không thể lấy dữ liệu bài viết');
                }
                return response.json();
            })
            .then(data => {
                setPosts(data);
                setLoading(false);
            })
            .catch(error => {
                setError(error.message);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="loading-message">Đang tải bài viết...</div>;
    }

    if (error) {
        return <div className="error-message">Lỗi: {error}</div>;
    }

    return (
    <main className="post-list-container">
        {posts.length > 0 ? (
            posts.map(post => (
                <div key={post._id} className="post-card">
                    {post.image && (
                        <img 
                            src={`http://localhost:5000${post.image}`} 
                            alt={post.title} 
                            className="post-image"
                        />
                    )}
                    <h2><Link to={`/posts/${post._id}`}>{post.title}</Link></h2>
                    <p className="post-excerpt">
                        {post.content.length > 150 
                            ? post.content.substring(0, 150) + "..." 
                            : post.content}
                    </p>
                    <small className="post-meta">
                        Đăng bởi: {post.author} vào ngày {new Date(post.date).toLocaleDateString()}
                    </small>
                </div>
            ))
        ) : (
            <div className="no-posts">Không có bài viết nào. Hãy thêm bài viết mới!</div>
        )}
    </main>
);

}

export default PostList;
