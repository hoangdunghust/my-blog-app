// my-blog-frontend/src/About.js
import React from 'react';
import './About.css';

function About() {
    return (
        <div className="page-container">
            <h2>Giới thiệu</h2>
  <p>
    Đây là trang giới thiệu về tôi và blog của tôi. Nơi đây dùng chia sẻ câu chuyện, sở thích và lý do tôi bắt đầu blog này.
  </p>
  <p>
    Mục tiêu của tôi là tạo ra một không gian để chia sẻ kiến thức, trải nghiệm và những suy nghĩ cá nhân về nhiều chủ đề khác nhau.
  </p>

  <h3>Về tôi</h3>
  <p>
    Xin chào! Tôi là <strong>[Hoàng Dũng]</strong>, một người yêu thích học hỏi và khám phá. Tôi quan tâm đến các lĩnh vực như
    <em>công nghệ, du lịch, ẩm thực</em> và luôn mong muốn được chia sẻ trải nghiệm với mọi người.
  </p>
  <p>
    Trong blog này, bạn sẽ tìm thấy những bài viết chân thực, gần gũi cùng góc nhìn cá nhân của tôi về cuộc sống và công việc.
  </p>
  <div className="container">
        {/* Phần đầu trang - Header */}
        <header className="header">
          {/* Ảnh đại diện */}
          <img
            className="avatar"
            src="https://placehold.co/160x160/292524/white?text=Avatar"
            alt="Ảnh đại diện"
          />
          <div className="profile-info">
            <h1>Hoàng Dũng</h1>
            <p>Lập trình viên và người chia sẻ kiến thức</p>
          </div>
        </header>

        {/* Phần giới thiệu - Bio Section */}
        <section className="section">
          <h2 className="section-title"></h2>
          <p className="bio-text">
            Chào mừng bạn đến với blog của tôi! Tôi là một lập trình viên với niềm đam mê khám phá và học hỏi những công nghệ mới. Tôi tạo ra blog này để chia sẻ những kinh nghiệm, kiến thức và dự án cá nhân trong lĩnh vực phát triển web và khoa học máy tính. Hy vọng những bài viết của tôi sẽ hữu ích cho bạn!
          </p>
        </section>

        {/* Phần kỹ năng và sở thích */}
        <section className="section">
          <h2 className="section-title">Sở thích & Kỹ năng</h2>
          <div className="grid-container">
            <div className="grid-item">
              <h3>Công nghệ</h3>
              <ul className="list-style">
                <li>React, Vue.js</li>
                <li>Node.js, Express</li>
                <li>C++, Python</li>
                <li>Cơ sở dữ liệu (SQL, NoSQL)</li>
              </ul>
            </div>
            <div className="grid-item">
              <h3>Sở thích khác</h3>
              <ul className="list-style">
                <li>Đọc sách (lịch sử, khoa học)</li>
                <li>Chơi cờ vua</li>
                <li>Khám phá ẩm thực</li>
                <li>Du lịch bụi</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Phần liên kết mạng xã hội */}
        <section>
          <h2 className="section-title">Kết nối với tôi</h2>
          <div className="social-links">
            <a
              href="#"
              className="social-link-btn github-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="#"
              className="social-link-btn linkedin-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="social-link-btn email-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Email
            </a>
          </div>
        </section>
      </div>
    </div>
    );
}

export default About;