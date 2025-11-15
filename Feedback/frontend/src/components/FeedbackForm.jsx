import React, { useState } from 'react'
import './FeedbackForm.css'

const FeedbackForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    rating: 5
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseInt(value) : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitStatus(null)

    const result = await onSubmit(formData)

    if (result.success) {
      setSubmitStatus({ type: 'success', message: 'Feedback submitted successfully!' })
      setFormData({
        name: '',
        email: '',
        message: '',
        rating: 5
      })
    } else {
      setSubmitStatus({ type: 'error', message: result.error || 'Failed to submit feedback' })
    }

    setSubmitting(false)
    setTimeout(() => setSubmitStatus(null), 5000)
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter your name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="Enter your email"
        />
      </div>

      <div className="form-group">
        <label htmlFor="message">Message *</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows="5"
          placeholder="Share your feedback..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="rating">Rating *</label>
        <div className="rating-input">
          {[1, 2, 3, 4, 5].map((star) => (
            <label key={star} className="star-label">
              <input
                type="radio"
                name="rating"
                value={star}
                checked={formData.rating === star}
                onChange={handleChange}
                required
              />
              <span className={`star ${formData.rating >= star ? 'active' : ''}`}>
                ⭐
              </span>
            </label>
          ))}
          <span className="rating-value">{formData.rating} / 5</span>
        </div>
      </div>

      {submitStatus && (
        <div className={`submit-status ${submitStatus.type}`}>
          {submitStatus.type === 'success' ? '✅' : '❌'} {submitStatus.message}
        </div>
      )}

      <button type="submit" className="submit-btn" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit Feedback'}
      </button>
    </form>
  )
}

export default FeedbackForm

