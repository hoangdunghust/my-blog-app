import React, { useState, useEffect } from 'react';
import './JokePage.css';

function JokePage() {
    const [joke, setJoke] = useState(null);
    const [translatedJoke, setTranslatedJoke] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Hàm để dịch một đoạn văn bản
    const translateJoke = async (text) => {
        try {
            const response = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(text)}`);
            const data = await response.json();
            // Lấy tất cả các phần đã dịch và ghép lại
            return data[0].map(item => item[0]).join('');
        } catch (err) {
            console.error("Lỗi khi dịch:", err);
            return "Không thể dịch câu chuyện cười.";
        }
    };

    const fetchJoke = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit');
            if (!response.ok) {
                throw new Error('Không thể tải câu chuyện cười. Vui lòng thử lại.');
            }
            const data = await response.json();
            setJoke(data);

            if (data.type === 'single') {
                const translated = await translateJoke(data.joke);
                setTranslatedJoke({ single: translated });
            } else {
                // Ghép cả setup và delivery lại để dịch một lần
                const fullJokeText = `${data.setup} ${data.delivery}`;
                const translated = await translateJoke(fullJokeText);
                setTranslatedJoke({ setup: translated });
            }
            
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJoke();
    }, []);

    if (loading) {
        return <div className="loading-message">Đang tải câu chuyện cười...</div>;
    }

    if (error) {
        return <div className="error-message">Lỗi: {error}</div>;
    }

    return (
        <div className="joke-container">
            <h2>Câu chuyện cười ngẫu nhiên</h2>
            {joke.type === 'single' ? (
                <>
                    <p className="joke-text original-text">**English:** {joke.joke}</p>
                    <p className="joke-text translated-text">**Tiếng Việt:** {translatedJoke.single}</p>
                </>
            ) : (
                <div className="twopart-joke">
                    <p className="joke-setup original-text">**English:** {joke.setup}</p>
                    <p className="joke-delivery original-text">**English:** {joke.delivery}</p>
                    <p className="joke-setup translated-text">**Tiếng Việt:** {translatedJoke.setup}</p>
                </div>
            )}
            <button onClick={fetchJoke} className="new-joke-button">Lấy một câu chuyện cười khác</button>
        </div>
    );
}

export default JokePage;
