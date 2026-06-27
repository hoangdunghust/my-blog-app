// my-blog-frontend/src/Contact.js
import React from 'react';
import './PageStyles.css';

function Contact() {
    return (
        <div className="page-container">
            <h2>Liên hệ</h2>
            <p>Nếu bạn có bất kỳ câu hỏi hoặc góp ý nào, đừng ngần ngại liên hệ với tôi qua email hoặc các trang mạng xã hội dưới đây.</p>
            <ul>
                <li>Gmail: hoangdung031605@gmail.com</li>
                <li>Git: hoangdunghust</li>
                <li>Facebook: <a href="https://www.facebook.com/hoangdungdeptrai123/" class="link-fb">hoangdung</a></li>
            </ul>
        </div>
    );
}

export default Contact;