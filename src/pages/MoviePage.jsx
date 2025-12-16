// src/pages/MoviePage.jsx
import React from 'react';
import { moviesData } from '../data/moviesData'; 
import MovieCard from '../components/MovieCard';

const MoviePage = () => {
  return (
    <div style={pageStyles.container}>
      <h2 style={pageStyles.heading}>Featured Cinema</h2>
      <div style={pageStyles.grid}>
        {}
        {moviesData.results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

const pageStyles = {
  container: {
    minHeight: '100vh',
    background: '#090a0f',
    padding: '50px 5%',
  },
  heading: { textAlign: 'center', color: '#fff', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '50px' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '40px',
    maxWidth: '1200px',
    margin: '0 auto'
  }
};

export default MoviePage;
