import React from 'react'
import './Filter.css'

const TitleFilter = ({ titleFilter, onTitleFilterChange }) => {
  return (
    <div className="filter-container">
      <label htmlFor="title-filter" className="filter-label">
        Filter by Title:
      </label>
      <input
        id="title-filter"
        type="text"
        value={titleFilter}
        onChange={(e) => onTitleFilterChange(e.target.value)}
        placeholder="Search movies by title..."
        className="filter-input"
      />
    </div>
  )
}

export default TitleFilter
