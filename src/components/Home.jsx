import React from 'react'
import MovieList from './MovieList'
import AddMovie from './AddMovie'
import TitleFilter from './Filter/Title'
import RateFilter from './Filter/Rate'

const Home = ({ 
  filteredMovies, 
  titleFilter, 
  setTitleFilter, 
  rateFilter, 
  setRateFilter, 
  onAddMovie, 
  onDeleteMovie 
}) => {
  return (
    <>
      <div className="filters-section">
        <TitleFilter 
          titleFilter={titleFilter}
          onTitleFilterChange={setTitleFilter}
        />
        <RateFilter 
          rateFilter={rateFilter}
          onRateFilterChange={setRateFilter}
        />
      </div>

      <AddMovie onAddMovie={onAddMovie} />
      
      <MovieList 
        movies={filteredMovies}
        onDeleteMovie={onDeleteMovie}
      />
    </>
  )
}

export default Home

