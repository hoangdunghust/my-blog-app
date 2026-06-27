import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import Header from './Header';
import PostList from './PostList';
import PostDetail from './PostDetail';
import PostForm from './PostForm';
import EditPost from './EditPost';
import Login from './Login.js';
import About from './About';
import Contact from './Contact';
import JokePage from './JokePage.js';
import CvReview from './CvReview';
import './App.css';

// Component chính
function App() {
    return (
        <Router>
            <AuthProvider>
                <div className="App">
                    <Header />
                    <div className="container">
                        <Routes>
                            <Route path="/" element={<PostList />} />
                            <Route path="/posts/:id" element={<PostDetail />} />
                            <Route path="/create-post" element={<PostForm />} />
                            <Route path="/edit-post/:id" element={<EditPost />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/jokes" element={<JokePage />} />
                            <Route path="/cv-review" element={<CvReview />} />
                        </Routes>
                    </div>
                </div>
            </AuthProvider>
        </Router>
    );
}

export default App;