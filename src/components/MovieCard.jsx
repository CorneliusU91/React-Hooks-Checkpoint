import React from 'react'
import './MovieCard.css'

const MovieCard = ({ movie, onDelete }) => {
  const { title, description, posterURL, rating } = movie

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={posterURL} alt={title} />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        <p className="movie-description">{description}</p>
        <div className="movie-rating">
          <span className="rating-label">Rating:</span>
          <div className="stars">
            {[...Array(5)].map((_, index) => (
              <span
                key={index}
                className={`star ${index < rating ? 'filled' : ''}`}
              >
                ★
              </span>
            ))}
          </div>
          <span className="rating-number">({rating}/5)</span>
        </div>
        <button className="delete-btn" onClick={() => onDelete(movie)}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default MovieCard