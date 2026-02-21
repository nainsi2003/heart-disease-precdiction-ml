import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

// Custom Gauge Chart Component for risk probability
const GaugeChart = ({ value, riskLevel }) => {
  // Value should be 0-100
  const percentage = Math.min(100, Math.max(0, value))
  
  // Calculate the rotation angle for the needle (from -90 to 90 degrees)
  const rotation = (percentage / 100) * 180 - 90
  
  // Get color based on risk level
  const getRiskColor = () => {
    if (riskLevel === 'High') return '#ef4444'
    if (riskLevel === 'Medium') return '#f59e0b'
    return '#22c55e'
  }
  
  const riskColor = getRiskColor()
  
  // Risk level text
  const getRiskText = () => {
    if (riskLevel === 'High') return 'High Risk'
    if (riskLevel === 'Medium') return 'Medium Risk'
    return 'Low Risk'
  }

  return (
    <div className="relative flex flex-col items-center justify-center p-4">
      <div className="relative w-48 h-24 overflow-hidden">
        {/* Gauge background */}
        <svg viewBox="0 0 200 100" className="w-full h-full">
          {/* Background arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* Colored arc segments */}
          <path
            d="M 20 100 A 80 80 0 0 1 60 30"
            fill="none"
            stroke="#22c55e"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.3"
          />
          <path
            d="M 60 30 A 80 80 0 0 1 140 30"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.3"
          />
          <path
            d="M 140 30 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#ef4444"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.3"
          />
          
          {/* Needle */}
          <g transform={`translate(100, 100) rotate(${rotation})`}>
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-65"
              stroke={riskColor}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle
              cx="0"
              cy="0"
              r="8"
              fill={riskColor}
            />
          </g>
          
          {/* Center point */}
          <circle cx="100" cy="100" r="12" fill="white" stroke="#374151" strokeWidth="2" />
        </svg>
      </div>
      
      {/* Risk percentage display */}
      <div className="text-center mt-2">
        <div className="text-4xl font-bold" style={{ color: riskColor }}>
          {percentage.toFixed(1)}%
        </div>
        <div className="text-lg font-medium text-gray-600 mt-1">
          {getRiskText()}
        </div>
      </div>
      
      {/* Scale labels */}
      <div className="flex justify-between w-48 mt-2 text-xs text-gray-400">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  )
}

// Feature Importance Bar Chart Component
const FeatureImportanceChart = ({ data }) => {
  // Transform shap_explanation object to array and sort by absolute value
  const chartData = Object.entries(data || {})
    .map(([feature, value]) => ({
      feature: feature.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      value: value,
      absValue: Math.abs(value)
    }))
    .sort((a, b) => b.absValue - a.absValue)
    .slice(0, 8) // Top 8 features
  
  const getBarColor = (value) => {
    return value > 0 ? '#ef4444' : '#22c55e'
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" horizontal={false} />
          <XAxis 
            type="number" 
            stroke="#9ca3af"
            tick={{ fill: '#6b7280', fontSize: 11 }}
          />
          <YAxis 
            type="category" 
            dataKey="feature" 
            stroke="#9ca3af"
            tick={{ fill: '#6b7280', fontSize: 11 }}
            width={100}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: 'none',
              borderRadius: '12px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
            formatter={(value) => [value.toFixed(4), 'Impact']}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.value)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

// Patient Data Card with Progress Bar
const PatientDataCard = ({ label, value, unit, normalRange, icon, colorClass }) => {
  // Calculate progress percentage (normalized for display)
  const getProgressValue = () => {
    if (normalRange && normalRange.max) {
      return Math.min(100, (value / normalRange.max) * 100)
    }
    return Math.min(100, value)
  }
  
  const progressValue = getProgressValue()
  
  // Check if value is in normal range
  const isNormal = () => {
    if (!normalRange) return true
    return value >= normalRange.min && value <= normalRange.max
  }
  
  const normal = isNormal()

  return (
    <div className="glass-card rounded-2xl p-5 hover:shadow-card-hover transition-all duration-300">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${colorClass} bg-opacity-10`}>
          <div className={`w-5 h-5 ${colorClass.replace('bg-', 'text-')}`}>
            {icon}
          </div>
        </div>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          normal 
            ? 'bg-green-100 text-green-700' 
            : 'bg-red-100 text-red-700'
        }`}>
          {normal ? 'Normal' : 'Abnormal'}
        </span>
      </div>
      
      <div className="space-y-2">
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-gray-800">{value}</span>
          {unit && <span className="text-sm text-gray-500">{unit}</span>}
        </div>
        
        {/* Progress bar */}
        <div className="mt-3">
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                normal ? 'bg-green-500' : 'bg-red-500'
              }`}
              style={{ width: `${progressValue}%` }}
            />
          </div>
          {normalRange && (
            <p className="text-xs text-gray-400 mt-1">
              Normal: {normalRange.min}-{normalRange.max} {unit}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

// Helper function to format form data for display
const formatPatientData = (formData) => {
  if (!formData) return []
  
  const dataMap = {
    age: { label: 'Age', unit: 'years', normalRange: { min: 18, max: 100 }, icon: '🎂' },
    trestbps: { label: 'Blood Pressure', unit: 'mmHg', normalRange: { min: 90, max: 120 }, icon: '💉' },
    chol: { label: 'Cholesterol', unit: 'mg/dL', normalRange: { min: 100, max: 200 }, icon: '🧬' },
    thalach: { label: 'Max Heart Rate', unit: 'bpm', normalRange: { min: 60, max: 100 }, icon: '❤️' },
    oldpeak: { label: 'ST Depression', unit: 'mm', normalRange: { min: 0, max: 2 }, icon: '📊' },
    fbs: { label: 'Fasting Blood Sugar', unit: 'mg/dL', normalRange: { min: 70, max: 100 }, icon: '🍬' },
  }
  
  // Map numeric values to display values for categorical fields
  const sexLabels = { 0: 'Female', 1: 'Male' }
  const cpLabels = { 0: 'Typical Angina', 1: 'Atypical Angina', 2: 'Non-anginal', 3: 'Asymptomatic' }
  const restecgLabels = { 0: 'Normal', 1: 'ST-T Abnormality', 2: 'LV Hypertrophy' }
  const exangLabels = { 0: 'No', 1: 'Yes' }
  const slopeLabels = { 0: 'Upsloping', 1: 'Flat', 2: 'Downsloping' }
  const caLabels = { 0: '0', 1: '1', 2: '2', 3: '3' }
  const thalLabels = { 1: 'Normal', 2: 'Fixed Defect', 3: 'Reversible Defect' }
  
  const categoricalMap = {
    sex: { label: 'Sex', icon: '👤', options: sexLabels },
    cp: { label: 'Chest Pain Type', icon: '🫀', options: cpLabels },
    restecg: { label: 'Resting ECG', icon: '📈', options: restecgLabels },
    exang: { label: 'Exercise Angina', icon: '🏃', options: exangLabels },
    slope: { label: 'ST Slope', icon: '📉', options: slopeLabels },
    ca: { label: 'Major Vessels', icon: '🔬', options: caLabels },
    thal: { label: 'Thalassemia', icon: '🧪', options: thalLabels },
  }
  
  const result = []
  
  // Add numerical fields
  Object.entries(dataMap).forEach(([key, config]) => {
    if (formData[key] !== undefined) {
      result.push({
        key,
        ...config,
        value: formData[key]
      })
    }
  })
  
  // Add categorical fields
  Object.entries(categoricalMap).forEach(([key, config]) => {
    if (formData[key] !== undefined) {
      result.push({
        key,
        label: config.label,
        value: config.options[formData[key]] || formData[key],
        unit: '',
        icon: config.icon,
        colorClass: 'bg-primary'
      })
    }
  })
  
  return result.slice(0, 6) // Return first 6 items for 3-column grid
}

// Main Result Component
const Result = ({ prediction, formData, loading, error }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Analyzing your health data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center p-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-2xl mb-4">
          <strong className="font-bold">Error:</strong>
          <span className="block sm:inline"> {error}</span>
        </div>
        <p className="text-gray-600">Please try again or contact support if the problem persists.</p>
      </div>
    )
  }

  if (!prediction) {
    return (
      <div className="text-center p-8">
        <h2 className="text-2xl font-bold text-medical-dark mb-6">Prediction Results</h2>
        <div className="bg-gray-100 rounded-2xl p-8">
          <div className="w-20 h-20 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <p className="text-gray-600">Fill out the form and submit to get your heart disease risk assessment.</p>
        </div>
      </div>
    )
  }

  // Extract data from prediction object
  const { probability, explanation, shap_explanation } = prediction

  // Handle both backend formats - probability can be string "53.0%" or number 0.53
  const probValue = typeof probability === 'string' ? parseFloat(probability.replace('%', '')) / 100 : probability
  const probabilityPercent = probValue * 100

  // Risk category rules
  let riskLevel
  if (probabilityPercent <= 34) {
    riskLevel = 'Low'
  } else if (probabilityPercent >= 35 && probabilityPercent <= 69) {
    riskLevel = 'Medium'
  } else {
    riskLevel = 'High'
  }

  // Get patient data for cards
  const patientData = formatPatientData(formData)

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-medical-dark mb-4">Prediction Results</h2>

      {/* Top Section: 2-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Gauge Chart for Risk Probability */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
            Risk Probability
          </h3>
          <GaugeChart value={probabilityPercent} riskLevel={riskLevel} />
          
          {/* Explanation */}
          {explanation && (
            <div className="mt-4 p-3 bg-blue-50 rounded-xl">
              <p className="text-sm text-gray-700 text-center">
                {explanation}
              </p>
            </div>
          )}
        </div>

        {/* Right: Bar Chart for Feature Importance */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Feature Importance
          </h3>
          <FeatureImportanceChart data={shap_explanation} />
          <p className="text-xs text-gray-500 mt-2 text-center">
            Positive values increase risk, negative values decrease risk
          </p>
        </div>
      </div>

      {/* Bottom Section: 3-Column Grid for Patient Data Cards */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Patient Health Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {patientData.map((item) => (
            <PatientDataCard
              key={item.key}
              label={item.label}
              value={item.value}
              unit={item.unit}
              normalRange={item.normalRange}
              icon={item.icon}
              colorClass={item.colorClass || 'bg-primary'}
            />
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-sm text-gray-700">Consult with a healthcare professional for personalized advice</p>
          </div>
          <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-sm text-gray-700">Maintain a healthy lifestyle with regular exercise</p>
          </div>
          <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-xl">
            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
              </svg>
            </div>
            <p className="text-sm text-gray-700">Monitor your blood pressure and cholesterol levels regularly</p>
          </div>
          <div className="flex items-start gap-3 p-3 bg-red-50 rounded-xl">
            <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-sm text-gray-700">Avoid smoking and limit alcohol consumption</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Result
