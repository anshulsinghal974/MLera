import { Trophy, Award, Star, Target, Zap, BookOpen } from 'lucide-react'

export default function Achievements() {
  const achievements = [
    {
      id: 1,
      title: 'First Steps',
      description: 'Complete your first module',
      icon: Star,
      unlocked: true,
      date: '2024-01-15',
      rarity: 'common',
    },
    {
      id: 2,
      title: 'Linear Regression Master',
      description: 'Score 100% on Linear Regression challenge',
      icon: Trophy,
      unlocked: true,
      date: '2024-01-20',
      rarity: 'rare',
    },
    {
      id: 3,
      title: 'Speed Learner',
      description: 'Complete 5 modules in one week',
      icon: Zap,
      unlocked: true,
      date: '2024-01-25',
      rarity: 'epic',
    },
    {
      id: 4,
      title: 'Knowledge Seeker',
      description: 'Complete 10 courses',
      icon: BookOpen,
      unlocked: false,
      date: null,
      rarity: 'common',
    },
    {
      id: 5,
      title: 'Challenge Champion',
      description: 'Win 10 challenges',
      icon: Award,
      unlocked: false,
      date: null,
      rarity: 'rare',
    },
    {
      id: 6,
      title: 'Perfect Score',
      description: 'Achieve 100% on all assessments',
      icon: Target,
      unlocked: false,
      date: null,
      rarity: 'legendary',
    },
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800'
      case 'rare':
        return 'border-blue-300 dark:border-blue-600 bg-blue-50 dark:bg-blue-900/20'
      case 'epic':
        return 'border-purple-300 dark:border-purple-600 bg-purple-50 dark:bg-purple-900/20'
      case 'legendary':
        return 'border-yellow-300 dark:border-yellow-600 bg-yellow-50 dark:bg-yellow-900/20'
      default:
        return 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800'
    }
  }

  const unlockedCount = achievements.filter(a => a.unlocked).length
  const totalPoints = achievements.filter(a => a.unlocked).reduce((sum, a) => {
    const points = { common: 10, rare: 50, epic: 100, legendary: 500 }
    return sum + (points[a.rarity as keyof typeof points] || 0)
  }, 0)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 text-blue-600 dark:text-blue-400">
          Achievements
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Track your accomplishments and milestones
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">{unlockedCount}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Achievements Unlocked</div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">{totalPoints}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Points</div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
              <Target className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">{Math.round((unlockedCount / achievements.length) * 100)}%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Completion Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement) => {
          const Icon = achievement.icon
          return (
            <div
              key={achievement.id}
              className={`border-2 rounded-xl p-6 transition-all ${
                achievement.unlocked
                  ? getRarityColor(achievement.rarity)
                  : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 opacity-60'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${
                  achievement.unlocked
                    ? 'bg-blue-100 dark:bg-blue-900/20'
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}>
                  <Icon className={`w-8 h-8 ${
                    achievement.unlocked
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-gray-400'
                  }`} />
                </div>
                <div className="flex-1">
                  <h3 className={`font-bold text-lg mb-1 ${
                    achievement.unlocked ? '' : 'text-gray-400'
                  }`}>
                    {achievement.title}
                  </h3>
                  <p className={`text-sm mb-2 ${
                    achievement.unlocked
                      ? 'text-gray-600 dark:text-gray-400'
                      : 'text-gray-500'
                  }`}>
                    {achievement.description}
                  </p>
                  {achievement.unlocked && achievement.date && (
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      Unlocked: {new Date(achievement.date).toLocaleDateString()}
                    </p>
                  )}
                  {!achievement.unlocked && (
                    <span className="inline-block px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs text-gray-600 dark:text-gray-400">
                      Locked
                    </span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

