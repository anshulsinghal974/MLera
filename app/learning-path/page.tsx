import MLVisualization from '@/components/MLVisualization'
import ProgressTracker from '@/components/ProgressTracker'
import { BookOpen, CheckCircle, Clock } from 'lucide-react'

export default function LearningPath() {
  const modules = [
    {
      id: 1,
      title: 'Introduction to Linear Regression',
      description: 'Learn the fundamentals of linear regression, one of the most fundamental techniques in machine learning.',
      status: 'completed',
      progress: 100,
      duration: '2 hours',
    },
    {
      id: 2,
      title: 'Understanding Neural Networks',
      description: 'Dive deep into neural networks and understand how they learn from data.',
      status: 'in-progress',
      progress: 60,
      duration: '4 hours',
    },
    {
      id: 3,
      title: 'Deep Learning Fundamentals',
      description: 'Master the concepts of deep learning and convolutional neural networks.',
      status: 'not-started',
      progress: 0,
      duration: '6 hours',
    },
    {
      id: 4,
      title: 'Natural Language Processing',
      description: 'Explore how machines understand and process human language.',
      status: 'not-started',
      progress: 0,
      duration: '5 hours',
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 text-blue-600 dark:text-blue-400">
          Learning Path
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Follow a structured path to master Machine Learning from basics to advanced concepts
        </p>
      </div>

      {/* Interactive Demo Section */}
      <div className="mb-8">
        <MLVisualization />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {modules.map((module) => (
            <div
              key={module.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    module.status === 'completed' 
                      ? 'bg-green-100 dark:bg-green-900/20' 
                      : module.status === 'in-progress'
                      ? 'bg-blue-100 dark:bg-blue-900/20'
                      : 'bg-gray-100 dark:bg-gray-700'
                  }`}>
                    {module.status === 'completed' ? (
                      <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                    ) : (
                      <BookOpen className={`w-6 h-6 ${
                        module.status === 'in-progress' 
                          ? 'text-blue-600 dark:text-blue-400' 
                          : 'text-gray-400'
                      }`} />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{module.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{module.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Clock className="w-4 h-4" />
                  {module.duration}
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Progress</span>
                  <span>{module.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      module.status === 'completed'
                        ? 'bg-green-500'
                        : 'bg-blue-600 dark:bg-blue-500'
                    }`}
                    style={{ width: `${module.progress}%` }}
                  />
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors">
                {module.status === 'completed' ? 'Review Module' : module.status === 'in-progress' ? 'Continue Learning' : 'Start Module'}
              </button>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <ProgressTracker />
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Modules Completed</span>
                <span className="font-bold">1/4</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total Progress</span>
                <span className="font-bold">40%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Time Spent</span>
                <span className="font-bold">3.2 hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

