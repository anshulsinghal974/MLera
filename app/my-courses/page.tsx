import { BookOpen, Play, Clock, CheckCircle } from 'lucide-react'

export default function MyCourses() {
  const courses = [
    {
      id: 1,
      title: 'Machine Learning Fundamentals',
      instructor: 'Dr. Sarah Johnson',
      progress: 75,
      totalLessons: 24,
      completedLessons: 18,
      thumbnail: '📊',
      lastAccessed: '2 days ago',
    },
    {
      id: 2,
      title: 'Deep Learning Specialization',
      instructor: 'Prof. Michael Chen',
      progress: 45,
      totalLessons: 32,
      completedLessons: 14,
      thumbnail: '🧠',
      lastAccessed: '1 week ago',
    },
    {
      id: 3,
      title: 'Natural Language Processing',
      instructor: 'Dr. Emily Rodriguez',
      progress: 20,
      totalLessons: 28,
      completedLessons: 6,
      thumbnail: '💬',
      lastAccessed: '3 weeks ago',
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 text-blue-600 dark:text-blue-400">
          My Courses
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Continue your learning journey from where you left off
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-700 dark:to-blue-800 p-8 text-center">
              <div className="text-6xl mb-2">{course.thumbnail}</div>
              <h3 className="text-xl font-bold text-white">{course.title}</h3>
              <p className="text-blue-100 text-sm mt-1">by {course.instructor}</p>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600 dark:text-gray-400">Progress</span>
                  <span className="font-semibold">{course.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>{course.completedLessons} of {course.totalLessons} lessons completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Last accessed {course.lastAccessed}</span>
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                <Play className="w-4 h-4" />
                Continue Learning
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Recommended Courses */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Recommended for You</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {['Computer Vision', 'Reinforcement Learning', 'Time Series Analysis', 'MLOps'].map((title, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="text-4xl mb-2">📚</div>
              <h3 className="font-semibold mb-1">{title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">New course available</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

