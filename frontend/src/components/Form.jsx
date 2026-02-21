import React, { useState } from 'react'

const Form = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    age: '',
    sex: '',
    cp: '',
    trestbps: '',
    chol: '',
    fbs: '',
    restecg: '',
    thalach: '',
    exang: '',
    oldpeak: '',
    slope: '',
    ca: '',
    thal: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Convert string values to numbers
    const numericData = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, parseFloat(value)])
    )
    onSubmit(numericData)
  }

  const isFormValid = Object.values(formData).every(value => value !== '')

  return (
    <div>
      <h2 className="text-2xl font-bold text-medical-dark mb-6">Health Information</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="age">Age</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="input-field"
              min="20"
              max="100"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="sex">Sex</label>
            <select
              id="sex"
              name="sex"
              value={formData.sex}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select</option>
              <option value="0">Female</option>
              <option value="1">Male</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="cp">Chest Pain Type</label>
            <select
              id="cp"
              name="cp"
              value={formData.cp}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select</option>
              <option value="0">Typical Angina</option>
              <option value="1">Atypical Angina</option>
              <option value="2">Non-anginal Pain</option>
              <option value="3">Asymptomatic</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="trestbps">Resting Blood Pressure (mm Hg)</label>
            <input
              type="number"
              id="trestbps"
              name="trestbps"
              value={formData.trestbps}
              onChange={handleChange}
              className="input-field"
              min="90"
              max="200"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="chol">Serum Cholesterol (mg/dl)</label>
            <input
              type="number"
              id="chol"
              name="chol"
              value={formData.chol}
              onChange={handleChange}
              className="input-field"
              min="100"
              max="600"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="fbs">Fasting Blood Sugar {'>'} 120 mg/dl</label>
            <select
              id="fbs"
              name="fbs"
              value={formData.fbs}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select</option>
              <option value="0">No</option>
              <option value="1">Yes</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="restecg">Resting ECG Results</label>
            <select
              id="restecg"
              name="restecg"
              value={formData.restecg}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select</option>
              <option value="0">Normal</option>
              <option value="1">ST-T Wave Abnormality</option>
              <option value="2">Left Ventricular Hypertrophy</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="thalach">Maximum Heart Rate Achieved</label>
            <input
              type="number"
              id="thalach"
              name="thalach"
              value={formData.thalach}
              onChange={handleChange}
              className="input-field"
              min="60"
              max="220"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="exang">Exercise Induced Angina</label>
            <select
              id="exang"
              name="exang"
              value={formData.exang}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select</option>
              <option value="0">No</option>
              <option value="1">Yes</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="oldpeak">ST Depression Induced by Exercise</label>
            <input
              type="number"
              id="oldpeak"
              name="oldpeak"
              value={formData.oldpeak}
              onChange={handleChange}
              className="input-field"
              step="0.1"
              min="0"
              max="6"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="slope">Slope of Peak Exercise ST Segment</label>
            <select
              id="slope"
              name="slope"
              value={formData.slope}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select</option>
              <option value="0">Upsloping</option>
              <option value="1">Flat</option>
              <option value="2">Downsloping</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="ca">Number of Major Vessels Colored by Fluoroscopy</label>
            <select
              id="ca"
              name="ca"
              value={formData.ca}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select</option>
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="thal">Thalassemia</label>
            <select
              id="thal"
              name="thal"
              value={formData.thal}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select</option>
              <option value="1">Normal</option>
              <option value="2">Fixed Defect</option>
              <option value="3">Reversible Defect</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={!isFormValid || loading}
          className={`w-full btn-primary ${(!isFormValid || loading) ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {loading ? 'Analyzing...' : 'Get Prediction'}
        </button>
      </form>
    </div>
  )
}

export default Form
