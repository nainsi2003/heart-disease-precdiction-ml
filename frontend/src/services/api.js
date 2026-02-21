// API service for communicating with the Flask backend

const API_BASE_URL = '/api' // Proxy to backend

export const predictHeartDisease = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error(`Server error: ${response.status} ${response.statusText}`)
    }

    const text = await response.text()
    if (!text) {
      throw new Error('Empty response from server. Please ensure the backend is running.')
    }

    const result = JSON.parse(text)
    if (result.error) {
      throw new Error(result.error)
    }

    return result
  } catch (error) {
    console.error('API Error:', error)
    // Provide more helpful error message for network errors
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('Cannot connect to backend. Please ensure the backend is running on http://localhost:5000')
    }
    throw error
  }
}

export const checkHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`)
    
    if (!response.ok) {
      throw new Error('Backend service unavailable')
    }

    const text = await response.text()
    if (!text) {
      throw new Error('Empty response from server')
    }

    return JSON.parse(text)
  } catch (error) {
    console.error('Health check failed:', error)
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('Cannot connect to backend. Please ensure the backend is running on http://localhost:5000')
    }
    throw error
  }
}
