// my-blog-frontend/src/PostDetail.js
import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "./PostDetail.css";

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:5000/api/posts/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Không tìm thấy bài viết");
        }
        return response.json();
      })
      .then((data) => {
        setPost(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Bạn có chắc chắn muốn xóa bài viết này không?")) {
      try {
        const response = await fetch(`http://localhost:5000/api/posts/${id}`, {
          method: "DELETE",
        });
        if (response.ok) {
          alert("Bài viết đã được xóa thành công!");
          navigate("/"); // Quay về trang chủ
        } else {
          alert("Có lỗi xảy ra khi xóa bài viết!");
        }
      } catch (error) {
        console.error("Lỗi khi xóa:", error);
        alert("Không thể kết nối đến server!");
      }
    }
  };

  if (loading) {
    return <div className="loading-message">Đang tải bài viết...</div>;
  }

  if (error) {
    return <div className="error-message">Lỗi: {error}</div>;
  }

  return (
    <div className="post-detail-container">
      <h1>{post.title}</h1>
      <p className="post-meta">
        Đăng bởi: {post.author} vào ngày{" "}
        {new Date(post.date).toLocaleDateString()}
      </p>

      {/* Nếu bài viết có ảnh thì hiển thị */}
     {post.image && (
  <div className="post-image-wrapper">
    <img
      src={`http://localhost:5000${post.image}`}
      alt={post.title}
      style={{ maxWidth: "100%", height: "auto", borderRadius: "8px" }}
    />
  </div>
)}


      {user && user.username === "admin" && (
        <div className="admin-actions">
          <Link to={`/edit-post/${post._id}`} className="edit-button">
            Chỉnh sửa
          </Link>
          <button onClick={handleDelete} className="delete-button">
            Xóa
          </button>
        </div>
      )}

      <div className="post-content">
        {post.content.split("\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <button
        onClick={() => navigate("/")}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        ← Quay lại
      </button>
    </div>
  );
}

export default PostDetail;
