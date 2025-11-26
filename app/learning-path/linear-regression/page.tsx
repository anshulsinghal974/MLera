import MLVisualization from '@/components/MLVisualization'
import { ArrowLeft, BookOpen, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function LinearRegressionModule() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/learning-path"
        className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Learning Path
      </Link>

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              Introduction to Linear Regression
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Module progress: 2/5</p>
          </div>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
          <div
            className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full"
            style={{ width: '40%' }}
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* What is Linear Regression */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center font-bold">
                1
              </div>
              <h2 className="text-2xl font-bold">What is Linear Regression?</h2>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Linear Regression is one of the most fundamental and widely used techniques in the field of machine learning and statistics. At its core, it&rsquo;s a method for modeling the relationship between a{' '}
              <span className="text-blue-600 dark:text-blue-400 font-semibold">dependent variable</span> (often denoted as Y) and one or more{' '}
              <span className="text-blue-600 dark:text-blue-400 font-semibold">independent variables</span> (X) by fitting a linear equation to the observed data.
            </p>
          </div>

          {/* Definition */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-l-4 border-yellow-400">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-5 h-5 text-yellow-500" />
              <h3 className="text-xl font-bold">Definition:</h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Linear Regression is a{' '}
              <span className="text-blue-600 dark:text-blue-400 font-semibold">supervised learning</span> algorithm that predicts a continuous output value based on one or more input{' '}
              <span className="text-blue-600 dark:text-blue-400 font-semibold">features</span>, assuming a linear relationship between the inputs and the output.
            </p>
          </div>

          {/* Interactive Visualization */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Interactive Visualization</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Experiment with the parameters below to see how they affect the linear regression model. Adjust the slope, intercept, and noise level to understand their impact on the data and prediction line.
            </p>
            <MLVisualization />
          </div>

          {/* Key Concepts */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Key Concepts</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">1. Dependent Variable (Y)</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  The variable we want to predict or explain. Also known as the target variable or output.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">2. Independent Variables (X)</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  The variables used to predict the dependent variable. Also known as features or predictors.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">3. Linear Relationship</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  A relationship that can be represented by a straight line, where changes in X result in proportional changes in Y.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">Module Navigation</h3>
            <div className="space-y-2">
              {[
                { title: 'What is Linear Regression?', completed: true },
                { title: 'Understanding the Equation', completed: true },
                { title: 'Cost Function', completed: false },
                { title: 'Gradient Descent', completed: false },
                { title: 'Practical Applications', completed: false },
              ].map((section, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg ${
                    section.completed
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-gray-50 dark:bg-gray-700/50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {section.completed ? (
                      <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 dark:border-gray-600" />
                    )}
                    <span className={section.completed ? 'font-medium' : 'text-gray-500'}>
                      {section.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors">
                Mark as Complete
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg font-semibold transition-colors">
                Take Quiz
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg font-semibold transition-colors">
                Download Notes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

