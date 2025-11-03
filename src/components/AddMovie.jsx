import React, { useState } from 'react'
import './AddMovie.css'

const AddMovie = ({ onAddMovie }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 1,
    trailer: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? Number(value) : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.title.trim() && formData.description.trim() && formData.posterURL.trim()) {
      onAddMovie(formData)
      setFormData({
        title: '',
        description: '',
        posterURL: '',
        rating: 1,
        trailer: ''
      })
    }
  }

  return (
    <div className="add-movie-container">
      <h2 className="add-movie-title">Add New Movie</h2>
      <form onSubmit={handleSubmit} className="add-movie-form">
        <div className="form-group">
          <label htmlFor="title" className="form-label">
            Movie Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter movie title"
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description" className="form-label">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter movie description"
            className="form-textarea"
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="posterURL" className="form-label">
            Poster URL *
          </label>
          <input
            type="url"
            id="posterURL"
            name="posterURL"
            value={formData.posterURL}
            onChange={handleChange}
            placeholder="Enter poster image URL"
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="trailer" className="form-label">
            Trailer Embed URL
          </label>
          <input
            type="url"
            id="trailer"
            name="trailer"
            value={formData.trailer}
            onChange={handleChange}
            placeholder="Enter YouTube embed URL (e.g., https://www.youtube.com/embed/VIDEO_ID)"
            className="form-input"
          />
          <small className="form-hint">
            Get embed URL from YouTube: Share → Embed → Copy src URL
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="rating" className="form-label">
            Rating
          </label>
          <select
            id="rating"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            className="form-select"
          >
            <option value={1}>1 Star</option>
            <option value={2}>2 Stars</option>
            <option value={3}>3 Stars</option>
            <option value={4}>4 Stars</option>
            <option value={5}>5 Stars</option>
          </select>
        </div>

        <button type="submit" className="submit-btn">
          Add Movie
        </button>
      </form>
    </div>
  )
}

export default AddMovie
