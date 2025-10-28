import React from 'react'
import MovieCard from './MovieCard'
import './MovieList.css'

const MovieList = ({ movies, onDeleteMovie }) => {
  if (movies.length === 0) {
    return (
      <div className="no-movies">
        <h3>No movies found</h3>
        <p>Add some movies to get started!</p>
      </div>
    )
  }

  return (
    <div className="movie-list">
      <h2 className="movie-list-title">
        Your Movies ({movies.length})
      </h2>
      <div className="movie-grid">
        {movies.map((movie, index) => (
          <MovieCard
            key={`${movie.title}-${index}`}
            movie={movie}
            onDelete={onDeleteMovie}
          />
        ))}
      </div>
    </div>
  )
}

export default MovieList
