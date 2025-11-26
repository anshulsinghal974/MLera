import Link from 'next/link'
import { ArrowRight, BookOpen, Trophy, Users, Brain } from 'lucide-react'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
          Welcome to MLera
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
          Your comprehensive platform for learning Machine Learning with interactive visualizations and hands-on practice
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/learning-path"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            Start Learning
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/challenges"
            className="bg-white dark:bg-gray-800 border-2 border-blue-600 text-blue-600 dark:text-blue-400 px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            View Challenges
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <BookOpen className="w-12 h-12 text-blue-600 dark:text-blue-400 mb-4" />
          <h3 className="text-2xl font-bold mb-2">Comprehensive Courses</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Learn from beginner to advanced with structured learning paths
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <Brain className="w-12 h-12 text-blue-600 dark:text-blue-400 mb-4" />
          <h3 className="text-2xl font-bold mb-2">Interactive Visualizations</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Understand ML concepts through interactive graphs and demos
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <Trophy className="w-12 h-12 text-blue-600 dark:text-blue-400 mb-4" />
          <h3 className="text-2xl font-bold mb-2">Track Progress</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor your learning journey with detailed progress tracking
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <Users className="w-12 h-12 text-blue-600 dark:text-blue-400 mb-4" />
          <h3 className="text-2xl font-bold mb-2">Buddy System</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Connect with peers and learn together
          </p>
        </div>
      </section>

      {/* Latest Content */}
      <section className="mb-16">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            <p className="text-sm uppercase tracking-wide text-blue-600 dark:text-blue-400 font-semibold mb-3">
              Freshly Added
            </p>
            <h2 className="text-3xl font-bold mb-4">This Week on MLera</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              We keep the platform updated with new machine learning content so you never run out of things to explore.
              Here’s a quick glimpse of the latest lessons and practice resources available to you right now.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                <div>
                  <h3 className="font-semibold text-lg">📌 Time Series Forecasting 101</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Understand seasonality, trend lines, and how to build basic forecasting models using Python notebooks.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                <div>
                  <h3 className="font-semibold text-lg">🧪 Evaluation Metrics Deep Dive</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Explore accuracy vs. F1-score, ROC curves, and learn when to use each metric with practical case studies.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                <div>
                  <h3 className="font-semibold text-lg">🤝 Community Hackathons</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Join weekend hackathons hosted by MLera mentors and solve real-world ML problems with your buddies.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-blue-400 dark:from-blue-800 dark:via-blue-700 dark:to-blue-600 rounded-2xl p-8 text-white">
            <p className="text-sm uppercase tracking-wide font-semibold mb-3 text-blue-100">
              Curated Path
            </p>
            <h2 className="text-3xl font-bold mb-4">Your Next Milestones</h2>
            <div className="space-y-4">
              {[
                {
                  title: 'Complete Linear Regression Module',
                  time: '30 mins',
                  detail: 'Finish the interactive walkthrough and ace the recap quiz.',
                },
                {
                  title: 'Try the Image Classification Challenge',
                  time: '45 mins',
                  detail: 'Build a CNN to classify street scenes and compare results on the leaderboard.',
                },
                {
                  title: 'Review Lexicon Highlights',
                  time: '15 mins',
                  detail: 'Read through new NLP terms added to the ML lexicon this week.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-white/10 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <span className="text-sm text-blue-100">{item.time}</span>
                  </div>
                  <p className="text-sm text-blue-50">{item.detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/learning-path"
                className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-blue-50 transition-colors"
              >
                Continue Path
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-700 dark:to-blue-800 rounded-2xl p-8 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose MLera?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <div className="text-4xl font-bold mb-2">100+</div>
            <div className="text-blue-100">Learning Modules</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">50+</div>
            <div className="text-blue-100">Interactive Demos</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">24/7</div>
            <div className="text-blue-100">Access Anytime</div>
          </div>
        </div>
      </section>
    </div>
  )
}

