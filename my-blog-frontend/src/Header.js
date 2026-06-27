// my-blog-frontend/src/Header.js
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import './Header.css';

function Header() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="header">
            <div className="header-content">
                <div className="header-top">
                    <h1>
                        <Link to="/">Blog Cá Nhân của Tôi</Link>
                    </h1>
                    <div className="auth-status">
                        {user ? (
                            <>
                                <span>Xin chào, {user.username}!</span>
                                <button onClick={handleLogout}>Đăng xuất</button>
                            </>
                        ) : (
                            <Link to="/login" className="login-link">Đăng nhập</Link>
                        )}
                    </div>
                </div>

                <nav className="header-nav">
                    <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Trang chủ</Link>
                    <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>Giới thiệu</Link>
                    <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Liên hệ</Link>
                    <Link to="/cv-review" className={location.pathname === '/cv-review' ? 'active' : ''}>Duyệt PDF</Link>
                    
                    {/* Chỉ hiển thị link này nếu người dùng là admin */}
                    {user && user.username === 'admin' && (
                        <Link to="/create-post" className={location.pathname === '/create-post' ? 'active' : ''}>
                            Tạo Bài Viết
                        </Link>
                    )}

                    <Link to="/jokes" className={location.pathname === '/jokes' ? 'active' : ''}>Jokes</Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;
