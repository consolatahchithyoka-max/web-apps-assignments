// src/components/MovieCard.jsx
import React, { useState } from 'react';

const MovieCard = ({ movie }) => {
  const [hover, setHover] = useState(false);
  const releaseYear = new Date(movie.release_date).getFullYear();

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.03)',
    borderRadius: '24px',
    backdropFilter: 'blur(15px)',
    border: hover ? '2px solid #f093fb' : '1px solid rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
    transition: 'all 0.4s ease',
    transform: hover ? 'translateY(-15px) scale(1.03)' : 'translateY(0)',
    boxShadow: hover ? '0 20px 40px rgba(0,0,0,0.6), 0 0 20px rgba(240, 147, 251, 0.3)' : 'none',
    cursor: 'pointer',
  };

  return (
    <div 
      style={cardStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={{ position: 'relative' }}>
        <img src={movie.poster_path} alt={movie.title} style={styles.image} />
        <div style={styles.ratingBadge}>{movie.vote_average}</div>
      </div>
      <div style={styles.content}>
        <h3 style={styles.cardTitle}>{movie.title}</h3>
        <div style={styles.metaData}>
          <span>{releaseYear}</span>
          <span>🔥 {movie.popularity.toFixed(0)}</span>
        </div>
        <p style={styles.overview}>
          {movie.overview.substring(0, 80)}... 
        </p>
      </div>
    </div>
  );
};

const styles = {
  image: { width: '100%', height: '300px', objectFit: 'cover' },
  ratingBadge: {
    position: 'absolute', top: '15px', right: '15px',
    background: 'linear-gradient(45deg, #f093fb, #f5576c)',
    padding: '4px 10px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 'bold'
  },
  content: { padding: '20px' },
  cardTitle: { margin: '0 0 10px 0', fontSize: '1.2rem', color: '#fff' },
  metaData: { display: 'flex', justifyContent: 'space-between', color: '#888', marginBottom: '15px' },
  overview: { color: '#bbb', fontSize: '0.85rem', lineHeight: '1.5' }
};

export default MovieCard;
