'use client'

import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface DataPoint {
  x: number
  y: number
  predicted: number
}

export default function MLVisualization() {
  const [slope, setSlope] = useState(2)
  const [intercept, setIntercept] = useState(1)
  const [noise, setNoise] = useState(0.5)

  // Generate sample data
  const generateData = (): DataPoint[] => {
    const data: DataPoint[] = []
    for (let i = 0; i <= 10; i++) {
      const actualY = slope * i + intercept + (Math.random() - 0.5) * noise * 2
      const predictedY = slope * i + intercept
      data.push({ x: i, y: actualY, predicted: predictedY })
    }
    return data
  }

  const [data, setData] = useState<DataPoint[]>(generateData())

  const handleRegenerate = () => {
    setData(generateData())
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Interactive Linear Regression Visualization</h2>
      
      <div className="mb-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Slope: {slope.toFixed(2)}
          </label>
          <input
            type="range"
            min="0"
            max="5"
            step="0.1"
            value={slope}
            onChange={(e) => {
              setSlope(parseFloat(e.target.value))
              setData(generateData())
            }}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">
            Intercept: {intercept.toFixed(2)}
          </label>
          <input
            type="range"
            min="-5"
            max="5"
            step="0.1"
            value={intercept}
            onChange={(e) => {
              setIntercept(parseFloat(e.target.value))
              setData(generateData())
            }}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">
            Noise Level: {noise.toFixed(2)}
          </label>
          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={noise}
            onChange={(e) => {
              setNoise(parseFloat(e.target.value))
              setData(generateData())
            }}
            className="w-full"
          />
        </div>
      </div>

      <div className="h-80 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
            <XAxis 
              dataKey="x" 
              label={{ value: 'X', position: 'insideBottom', offset: -5 }}
              className="text-gray-700 dark:text-gray-300"
            />
            <YAxis 
              label={{ value: 'Y', angle: -90, position: 'insideLeft' }}
              className="text-gray-700 dark:text-gray-300"
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #ccc',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="y" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ r: 4 }}
              name="Actual Data"
            />
            <Line 
              type="monotone" 
              dataKey="predicted" 
              stroke="#ef4444" 
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Predicted Line"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <button
        onClick={handleRegenerate}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
      >
        Regenerate Data
      </button>

      <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          <strong>Equation:</strong> y = {slope.toFixed(2)}x + {intercept.toFixed(2)}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Adjust the sliders to see how the linear regression line changes. The red dashed line represents the predicted values, while blue dots show the actual data points.
        </p>
      </div>
    </div>
  )
}

