'use client'

import { useEffect, useState } from 'react'
import { CheckCircle, Circle, TrendingUp } from 'lucide-react'

interface ProgressItem {
  id: string
  title: string
  completed: boolean
  progress: number
}

export default function ProgressTracker() {
  const [progressItems, setProgressItems] = useState<ProgressItem[]>([
    { id: '1', title: 'Introduction to Linear Regression', completed: true, progress: 100 },
    { id: '2', title: 'Understanding Neural Networks', completed: false, progress: 60 },
    { id: '3', title: 'Deep Learning Fundamentals', completed: false, progress: 0 },
    { id: '4', title: 'Natural Language Processing', completed: false, progress: 0 },
  ])

  const overallProgress = progressItems.reduce((acc, item) => acc + item.progress, 0) / progressItems.length

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          Learning Progress
        </h2>
        <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
          {Math.round(overallProgress)}%
        </div>
      </div>

      <div className="space-y-4">
        {progressItems.map((item) => (
          <div key={item.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {item.completed ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-400" />
                )}
                <span className="font-medium">{item.title}</span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">{item.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${item.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}