import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Form from '../components/Form'
import Result from '../components/Result'

const Home = () => {
  const [prediction, setPrediction] = useState(null)
  const [formData, setFormData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handlePrediction = async (data) => {
    setFormData(data)
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      // Check if response is ok and has content
      if (!response.ok) {
        throw new Error(`Server error: ${response.status} ${response.statusText}`)
      }

      const text = await response.text()
      if (!text) {
        throw new Error('Empty response from server. Please ensure the backend is running.')
      }

      const result = JSON.parse(text)
      if (!response.ok) {
        throw new Error(result.error || 'Prediction failed')
      }
      setPrediction(result)
    } catch (err) {
      // Provide more helpful error messages
      if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
        setError('Cannot connect to backend. Please ensure the backend is running on http://localhost:5000')
      } else {
        setError(err.message)
      }
      console.error('Prediction error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-medical-light">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-medical-dark mb-4">
              Heart Disease Prediction
            </h1>
            <p className="text-lg text-gray-600">
              Enter your health information to get a personalized heart disease risk assessment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="card">
              <Form onSubmit={handlePrediction} loading={loading} />
            </div>

            <div className="card">
              <Result 
                prediction={prediction} 
                formData={formData}
                loading={loading} 
                error={error} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
