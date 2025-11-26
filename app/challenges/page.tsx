import { Trophy, Clock, Users, Star } from 'lucide-react'

export default function Challenges() {
  const challenges = [
    {
      id: 1,
      title: 'Linear Regression Challenge',
      description: 'Build a linear regression model to predict house prices based on various features.',
      difficulty: 'Easy',
      points: 100,
      participants: 1234,
      timeLimit: '2 hours',
      status: 'available',
    },
    {
      id: 2,
      title: 'Neural Network Classification',
      description: 'Create a neural network to classify images of handwritten digits.',
      difficulty: 'Medium',
      points: 250,
      participants: 856,
      timeLimit: '4 hours',
      status: 'available',
    },
    {
      id: 3,
      title: 'Deep Learning Project',
      description: 'Develop a deep learning model for sentiment analysis on movie reviews.',
      difficulty: 'Hard',
      points: 500,
      participants: 432,
      timeLimit: '8 hours',
      status: 'locked',
    },
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
      case 'Medium':
        return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
      case 'Hard':
        return 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 text-blue-600 dark:text-blue-400">
          Challenges
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Test your skills with hands-on machine learning challenges
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow ${
              challenge.status === 'locked' ? 'opacity-60' : ''
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-bold flex-1">{challenge.title}</h3>
              {challenge.status === 'locked' && (
                <div className="text-gray-400">🔒</div>
              )}
            </div>

            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {challenge.description}
            </p>

            <div className="flex items-center gap-2 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyColor(challenge.difficulty)}`}>
                {challenge.difficulty}
              </span>
            </div>

            <div className="space-y-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span>{challenge.points} points</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{challenge.timeLimit}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>{challenge.participants} participants</span>
              </div>
            </div>

            <button
              className={`w-full py-2 px-4 rounded-lg font-semibold transition-colors ${
                challenge.status === 'locked'
                  ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
              disabled={challenge.status === 'locked'}
            >
              {challenge.status === 'locked' ? 'Locked' : 'Start Challenge'}
            </button>
          </div>
        ))}
      </div>

      {/* Leaderboard Section */}
      <div className="mt-12 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Star className="w-6 h-6 text-yellow-500" />
          Top Performers
        </h2>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((rank) => (
            <div key={rank} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  rank === 1 ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400' :
                  rank === 2 ? 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300' :
                  rank === 3 ? 'bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400' :
                  'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                }`}>
                  {rank}
                </div>
                <span className="font-medium">User {rank}</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span className="font-bold">{1500 - rank * 100} pts</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

