import React, { useState, useEffect } from 'react'
import FeedbackForm from './components/FeedbackForm'
import FeedbackTable from './components/FeedbackTable'
import AnalyticsCards from './components/AnalyticsCards'
import './App.css'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function App() {
  const [feedbacks, setFeedbacks] = useState([])
  const [stats, setStats] = useState({
    totalFeedbacks: 0,
    averageRating: 0,
    positiveCount: 0,
    negativeCount: 0
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchFeedbacks = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/feedback`)
      if (!response.ok) throw new Error('Failed to fetch feedbacks')
      const data = await response.json()
      setFeedbacks(data)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching feedbacks:', err)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/stats`)
      if (!response.ok) throw new Error('Failed to fetch stats')
      const data = await response.json()
      setStats(data)
    } catch (err) {
      console.error('Error fetching stats:', err)
    }
  }

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      await Promise.all([fetchFeedbacks(), fetchStats()])
      setLoading(false)
    }
    loadData()
  }, [])

  const handleFeedbackSubmit = async (feedbackData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(feedbackData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to submit feedback')
      }

      const newFeedback = await response.json()
      setFeedbacks([newFeedback, ...feedbacks])
      await fetchStats()
      return { success: true }
    } catch (err) {
      console.error('Error submitting feedback:', err)
      return { success: false, error: err.message }
    }
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>📊 Feedback Management Dashboard</h1>
          <p>Collect, view, and analyze customer feedback</p>
        </header>

        {error && (
          <div className="error-banner">
            ⚠️ Error: {error}. Please make sure the backend server is running.
          </div>
        )}

        <AnalyticsCards stats={stats} loading={loading} />

        <div className="content-grid">
          <section className="form-section">
            <h2>Submit Feedback</h2>
            <FeedbackForm onSubmit={handleFeedbackSubmit} />
          </section>

          <section className="table-section">
            <h2>All Feedbacks</h2>
            {loading ? (
              <div className="loading">Loading feedbacks...</div>
            ) : (
              <FeedbackTable feedbacks={feedbacks} />
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default App

