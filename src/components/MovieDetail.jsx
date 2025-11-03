import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './MovieDetail.css'

const MovieDetail = ({ movies }) => {
  const { movieTitle } = useParams()
  const navigate = useNavigate()

  const movie = movies.find(m => 
    m.title.toLowerCase().replace(/\s+/g, '-') === movieTitle
  )

  if (!movie) {
    return (
      <div className="movie-detail-container">
        <div className="movie-not-found">
          <h2>Movie not found</h2>
          <button onClick={() => navigate('/')} className="back-btn">
            Go Back Home
          </button>
        </div>
      </div>
    )
  }

  const { title, description, posterURL, rating, trailer } = movie

  return (
    <div className="movie-detail-container">
      <button onClick={() => navigate('/')} className="back-btn">
        ← Back to Home
      </button>
      
      <div className="movie-detail-content">
        <div className="movie-detail-poster">
          <img src={posterURL} alt={title} />
        </div>
        
        <div className="movie-detail-info">
          <h1 className="movie-detail-title">{title}</h1>
          
          <div className="movie-detail-rating">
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

          <div className="movie-detail-description">
            <h2>Description</h2>
            <p>{description}</p>
          </div>

          {trailer && (
            <div className="movie-detail-trailer">
              <h2>Trailer</h2>
              <div className="trailer-embed">
                <iframe
                  src={trailer}
                  title={`${title} Trailer`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MovieDetail

