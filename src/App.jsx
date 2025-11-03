import React, { useState, useMemo } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import MovieDetail from './components/MovieDetail'
import './App.css'

function App() {
  const [movies, setMovies] = useState([
    {
      title: "The Shawshank Redemption",
      description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
      posterURL: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/6hB3S9bIaco"
    },
    {
      title: "The Godfather",
      description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
      posterURL: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/UaVTIH8mujA"
    },
    {
      title: "The Dark Knight",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      posterURL: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
    }
  ])

  const [titleFilter, setTitleFilter] = useState('')
  const [rateFilter, setRateFilter] = useState(0)

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase())
      const matchesRate = movie.rating >= rateFilter
      return matchesTitle && matchesRate
    })
  }, [movies, titleFilter, rateFilter])

  const addMovie = (newMovie) => {
    setMovies(prevMovies => [...prevMovies, newMovie])
  }

  const deleteMovie = (movieToDelete) => {
    setMovies(prevMovies => 
      prevMovies.filter(movie => movie !== movieToDelete)
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🎬 My Movie Collection</h1>
        <p className="app-subtitle">Manage your favorite movies and TV shows</p>
      </header>

      <main className="app-main">
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                filteredMovies={filteredMovies}
                titleFilter={titleFilter}
                setTitleFilter={setTitleFilter}
                rateFilter={rateFilter}
                setRateFilter={setRateFilter}
                onAddMovie={addMovie}
                onDeleteMovie={deleteMovie}
              />
            } 
          />
          <Route 
            path="/movie/:movieTitle" 
            element={<MovieDetail movies={movies} />} 
          />
        </Routes>
      </main>
    </div>
  )
}

export default App