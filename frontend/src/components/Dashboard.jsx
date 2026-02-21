import React, { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea, ReferenceLine, Area, AreaChart } from 'recharts'

// Sample data for patient metrics over time
const generateChartData = () => {
  const data = []
  const now = new Date()
  for (let i = 6; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      heartRate: Math.floor(Math.random() * (95 - 65 + 1)) + 65,
      systolic: Math.floor(Math.random() * (140 - 110 + 1)) + 110,
      diastolic: Math.floor(Math.random() * (90 - 70 + 1)) + 70,
      oxygen: Math.floor(Math.random() * (99 - 94 + 1)) + 94,
    })
  }
  return data
}

// Current vital signs data
const initialVitals = {
  heartRate: { value: 72, trend: 'stable', status: 'Normal', unit: 'bpm' },
  bloodPressure: { value: '120/80', systolic: 120, diastolic: 80, trend: 'down', status: 'Normal', unit: 'mmHg' },
  oxygen: { value: 98, trend: 'up', status: 'Normal', unit: '%' },
}

// Custom tooltip for the chart
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-4 rounded-xl shadow-lg">
        <p className="font-semibold text-gray-800 mb-2">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-gray-600">{entry.name}:</span>
            <span className="font-medium">{entry.value}</span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

// Vital Sign Card Component
const VitalCard = ({ title, value, unit, trend, status, icon, color }) => {
  const getTrendIcon = () => {
    if (trend === 'up') {
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      )
    } else if (trend === 'down') {
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      )
    }
    return (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
      </svg>
    )
  }

  const getStatusClass = () => {
    switch (status) {
      case 'Normal': return 'status-normal'
      case 'High': return 'status-high'
      case 'Low': return 'status-low'
      default: return 'status-normal'
    }
  }

  const getTrendClass = () => {
    switch (trend) {
      case 'up': return 'trend-up'
      case 'down': return 'trend-down'
      default: return 'trend-stable'
    }
  }

  return (
    <div className="vital-card group cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
          <div className={`w-6 h-6 ${color.replace('bg-', 'text-')}`}>
            {icon}
          </div>
        </div>
        <span className={getStatusClass()}>{status}</span>
      </div>
      
      <div className="space-y-1">
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-gray-800">{value}</span>
          {unit && <span className="text-sm text-gray-500">{unit}</span>}
        </div>
      </div>
      
      <div className={`mt-4 flex items-center gap-1 text-sm ${getTrendClass()}`}>
        {getTrendIcon()}
        <span className="capitalize">{trend}</span>
      </div>
      
      {/* Decorative gradient line */}
      <div className={`mt-4 h-1 rounded-full bg-gradient-to-r ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
    </div>
  )
}

// Main Dashboard Component
const Dashboard = () => {
  const [chartData, setChartData] = useState([])
  const [vitals, setVitals] = useState(initialVitals)
  const [selectedMetric, setSelectedMetric] = useState('heartRate')
  const [isLive, setIsLive] = useState(true)

  useEffect(() => {
    setChartData(generateChartData())
    
    // Simulate real-time updates
    const interval = setInterval(() => {
      if (isLive) {
        setVitals(prev => ({
          heartRate: {
            ...prev.heartRate,
            value: Math.floor(Math.random() * (90 - 60 + 1)) + 60,
            trend: Math.random() > 0.5 ? 'up' : 'down',
          },
          bloodPressure: {
            ...prev.bloodPressure,
            systolic: Math.floor(Math.random() * (135 - 105 + 1)) + 105,
            diastolic: Math.floor(Math.random() * (85 - 65 + 1)) + 65,
            value: `${Math.floor(Math.random() * (135 - 105 + 1)) + 105}/${Math.floor(Math.random() * (85 - 65 + 1)) + 65}`,
            trend: Math.random() > 0.5 ? 'up' : 'down',
          },
          oxygen: {
            ...prev.oxygen,
            value: Math.floor(Math.random() * (100 - 93 + 1)) + 93,
            trend: Math.random() > 0.5 ? 'up' : 'down',
          },
        }))
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [isLive])

  const getMetricColor = (metric) => {
    switch (metric) {
      case 'heartRate': return '#ef4444'
      case 'systolic': return '#8b5cf6'
      case 'oxygen': return '#3b82f6'
      default: return '#2563eb'
    }
  }

  const getMetricNormalRange = (metric) => {
    switch (metric) {
      case 'heartRate': return { min: 60, max: 100 }
      case 'systolic': return { min: 90, max: 120 }
      case 'oxygen': return { min: 95, max: 100 }
      default: return { min: 0, max: 100 }
    }
  }

  return (
    <div className="dashboard-background min-h-screen p-6 md:p-8">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-12 h-12 bg-heart-red bg-opacity-10 rounded-full flex items-center justify-center">
              <svg className="w-7 h-7 text-heart-red heartbeat" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>
            <h1 className="text-4xl font-bold gradient-text">
              Health Monitoring Dashboard
            </h1>
          </div>
          <p className="text-gray-600 text-lg">Real-time patient vital signs and analytics</p>
          
          {/* Live indicator */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-500 pulse-live' : 'bg-gray-400'}`} />
            <span className="text-sm text-gray-500">{isLive ? 'Live Monitoring' : 'Paused'}</span>
            <button 
              onClick={() => setIsLive(!isLive)}
              className="ml-4 px-4 py-1 bg-medical-dark text-white text-sm rounded-full hover:bg-primary transition-colors"
            >
              {isLive ? 'Pause' : 'Resume'}
            </button>
          </div>
        </div>

        {/* Vital Sign Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <VitalCard 
            title="Heart Rate"
            value={vitals.heartRate.value}
            unit="bpm"
            trend={vitals.heartRate.trend}
            status={vitals.heartRate.value >= 60 && vitals.heartRate.value <= 100 ? 'Normal' : vitals.heartRate.value > 100 ? 'High' : 'Low'}
            icon={
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            }
            color="bg-heart-red"
          />
          
          <VitalCard 
            title="Blood Pressure"
            value={vitals.bloodPressure.value}
            unit="mmHg"
            trend={vitals.bloodPressure.trend}
            status={vitals.bloodPressure.systolic <= 120 && vitals.bloodPressure.diastolic <= 80 ? 'Normal' : 'High'}
            icon={
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            }
            color="bg-blood-pressure"
          />
          
          <VitalCard 
            title="Oxygen Level"
            value={vitals.oxygen.value}
            unit="%"
            trend={vitals.oxygen.trend}
            status={vitals.oxygen.value >= 95 ? 'Normal' : 'Low'}
            icon={
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                <circle cx="12" cy="12" r="5"/>
              </svg>
            }
            color="bg-oxygen-blue"
          />
        </div>

        {/* Analytics Chart */}
        <div className="chart-container">
          <div className="flex flex-col md:flex-row items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Patient Metrics Over Time</h2>
              <p className="text-gray-500">7-day vital signs trend analysis</p>
            </div>
            
            {/* Metric selector */}
            <div className="flex gap-2 mt-4 md:mt-0">
              {[
                { key: 'heartRate', label: 'Heart Rate', color: '#ef4444' },
                { key: 'systolic', label: 'Blood Pressure', color: '#8b5cf6' },
                { key: 'oxygen', label: 'Oxygen', color: '#3b82f6' },
              ].map((metric) => (
                <button
                  key={metric.key}
                  onClick={() => setSelectedMetric(metric.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedMetric === metric.key
                      ? 'text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  style={{
                    backgroundColor: selectedMetric === metric.key ? metric.color : undefined,
                  }}
                >
                  {metric.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={getMetricColor(selectedMetric)} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={getMetricColor(selectedMetric)} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date" 
                  stroke="#9ca3af"
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                />
                <YAxis 
                  stroke="#9ca3af"
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  domain={['dataMin - 10', 'dataMax + 10']}
                />
                <Tooltip content={<CustomTooltip />} />
                
                {/* Normal range reference area */}
                <ReferenceArea
                  y1={getMetricNormalRange(selectedMetric).min}
                  y2={getMetricNormalRange(selectedMetric).max}
                  fill="#22c55e"
                  fillOpacity={0.1}
                  strokeOpacity={0}
                />
                
                {/* Normal range reference lines */}
                <ReferenceLine 
                  y={getMetricNormalRange(selectedMetric).max} 
                  stroke="#22c55e" 
                  strokeDasharray="5 5"
                  label={{ value: 'Normal Max', fontSize: 10, fill: '#22c55e', position: 'right' }}
                />
                <ReferenceLine 
                  y={getMetricNormalRange(selectedMetric).min} 
                  stroke="#22c55e" 
                  strokeDasharray="5 5"
                  label={{ value: 'Normal Min', fontSize: 10, fill: '#22c55e', position: 'right' }}
                />
                
                <Area
                  type="monotone"
                  dataKey={selectedMetric}
                  stroke={getMetricColor(selectedMetric)}
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorMetric)"
                  activeDot={{ r: 8, strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Chart Legend */}
          <div className="mt-4 flex items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-green-500 rounded-full opacity-50" />
              <span>Normal Range ({getMetricNormalRange(selectedMetric).min}-{getMetricNormalRange(selectedMetric).max})</span>
            </div>
            <div className="flex items-center gap-2">
              <div 
                className="w-4 h-1 rounded-full" 
                style={{ backgroundColor: getMetricColor(selectedMetric) }}
              />
              <span>Current Metric</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>© 2024 Health Monitoring Dashboard • Real-time Analytics</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
