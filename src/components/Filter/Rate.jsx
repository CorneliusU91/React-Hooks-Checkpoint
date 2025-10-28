import React from 'react'
import './Filter.css'

const RateFilter = ({ rateFilter, onRateFilterChange }) => {
  return (
    <div className="filter-container">
      <label htmlFor="rate-filter" className="filter-label">
        Filter by Rating:
      </label>
      <select
        id="rate-filter"
        value={rateFilter}
        onChange={(e) => onRateFilterChange(Number(e.target.value))}
        className="filter-select"
      >
        <option value={0}>All Ratings</option>
        <option value={1}>1+ Stars</option>
        <option value={2}>2+ Stars</option>
        <option value={3}>3+ Stars</option>
        <option value={4}>4+ Stars</option>
        <option value={5}>5 Stars</option>
      </select>
    </div>
  )
}

export default RateFilter
