// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MoviePage from './pages/MoviePage';

function Home() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div style={styles.heroContainer}>
      <div style={styles.contentBox}>
        <h1 style={styles.title}>MOVIESTREAM</h1>
        
        {}
        <div style={styles.imageWrapper}>
          <img 
            src="/soldier.jpg" 
            alt="Cinema Icon" 
            width="100%"
            height="80%"
          />
        </div>

        <p style={styles.subtitle}>EXPERIENCE CINEMA BEYOND BORDERS</p>
        
        <Link 
          to="/movies" 
          style={{
            ...styles.button,
            background: isHovered 
              ? 'linear-gradient(45deg, #f093fb 0%, #f5576c 100%)' 
              : 'rgba(255, 255, 255, 0.05)',
            transform: isHovered ? 'scale(1.1) translateY(-5px)' : 'scale(1)',
            boxShadow: isHovered ? '0 15px 30px rgba(245, 87, 108, 0.4)' : 'none',
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          View All Movies →
        </Link>
      </div>
    </div>
  );
}

const styles = {
  heroContainer: {
    height: '100vh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'radial-gradient(circle at center, #1b2735 0%, #090a0f 100%)',
    margin: 0,
    overflow: 'hidden',
  },
  contentBox: { textAlign: 'center' },
  title: {
    fontSize: '5rem',
    margin: 0,
    color: '#fff',
    fontWeight: '900',
    letterSpacing: '10px',
    background: 'linear-gradient(to bottom, #ffffff 20%, #888 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  imageWrapper: { margin: '20px 0' },
  heroImage: { width: '90px', filter: 'drop-shadow(0px 0px 10px #f093fb)' },
  subtitle: { color: '#f093fb', letterSpacing: '5px', marginBottom: '40px', fontSize: '0.9rem' },
  button: {
    display: 'inline-block',
    padding: '16px 40px',
    fontSize: '1rem',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '50px',
    border: '2px solid #f093fb',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    fontWeight: 'bold',
  }
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<MoviePage />} />
      </Routes>
    </Router>
  );
}
