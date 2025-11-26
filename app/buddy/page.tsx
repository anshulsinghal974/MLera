import { Users, MessageCircle, UserPlus, Search } from 'lucide-react'

export default function Buddy() {
  const buddies = [
    {
      id: 1,
      name: 'Aarav Sharma',
      avatar: 'AS',
      status: 'online',
      currentModule: 'Neural Networks',
      progress: 65,
      mutualCourses: 3,
    },
    {
      id: 2,
      name: 'Neha Patel',
      avatar: 'NP',
      status: 'offline',
      currentModule: 'Deep Learning',
      progress: 80,
      mutualCourses: 2,
    },
    {
      id: 3,
      name: 'Rohan Singh',
      avatar: 'RS',
      status: 'online',
      currentModule: 'Linear Regression',
      progress: 45,
      mutualCourses: 1,
    },
  ]

  const studyGroups = [
    {
      id: 1,
      name: 'ML Study Group',
      members: 12,
      topic: 'Deep Learning',
      nextSession: 'Tomorrow, 6 PM',
    },
    {
      id: 2,
      name: 'NLP Enthusiasts',
      members: 8,
      topic: 'Natural Language Processing',
      nextSession: 'Friday, 4 PM',
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 text-blue-600 dark:text-blue-400">
          Buddy System
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Connect with peers, form study groups, and learn together
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* My Buddies */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                My Study Buddies
              </h2>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2">
                <UserPlus className="w-4 h-4" />
                Find Buddies
              </button>
            </div>

            <div className="space-y-4">
              {buddies.map((buddy) => (
                <div
                  key={buddy.id}
                  className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-blue-600 dark:bg-blue-500 text-white flex items-center justify-center font-semibold">
                      {buddy.avatar}
                    </div>
                    <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white dark:border-gray-800 ${
                      buddy.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold">{buddy.name}</h3>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {buddy.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Studying: {buddy.currentModule} ({buddy.progress}%)
                    </p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">
                      {buddy.mutualCourses} mutual course{buddy.mutualCourses !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <button className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/30 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Study Groups */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              Study Groups
            </h2>

            <div className="space-y-4">
              {studyGroups.map((group) => (
                <div
                  key={group.id}
                  className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg mb-1">{group.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Topic: {group.topic}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-full text-sm font-semibold">
                      {group.members} members
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Next session: {group.nextSession}
                    </p>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                      Join Session
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Find Study Partners */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Search className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Find Study Partners
            </h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Search by course or skill..."
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors">
                Search
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">Your Network</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Study Buddies</span>
                <span className="font-bold">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Study Groups</span>
                <span className="font-bold">2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Messages</span>
                <span className="font-bold">12</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

