'use client'

import { Search, Book, Lightbulb } from 'lucide-react'
import { useState } from 'react'

export default function Lexicon() {
  const [searchTerm, setSearchTerm] = useState('')

  const terms = [
    {
      term: 'Linear Regression',
      category: 'Supervised Learning',
      definition: 'A supervised learning algorithm that predicts a continuous output value based on one or more input features, assuming a linear relationship between the inputs and the output.',
      example: 'Predicting house prices based on features like size, location, and number of bedrooms.',
    },
    {
      term: 'Neural Network',
      category: 'Deep Learning',
      definition: 'A computing system inspired by biological neural networks that constitute animal brains. It consists of interconnected nodes (neurons) that process information.',
      example: 'Image recognition systems use neural networks to identify objects in photos.',
    },
    {
      term: 'Overfitting',
      category: 'Model Evaluation',
      definition: 'A modeling error that occurs when a function is too closely fit to a limited set of data points, resulting in poor performance on new data.',
      example: 'A model that memorizes training data perfectly but fails on test data is overfitted.',
    },
    {
      term: 'Gradient Descent',
      category: 'Optimization',
      definition: 'An optimization algorithm used to minimize a function by iteratively moving in the direction of steepest descent (negative gradient).',
      example: 'Used to find the optimal weights in a neural network during training.',
    },
    {
      term: 'Cross-Validation',
      category: 'Model Evaluation',
      definition: 'A resampling procedure used to evaluate machine learning models on a limited data sample by splitting data into training and validation sets multiple times.',
      example: 'K-fold cross-validation divides data into k subsets and trains k models, each using a different subset for validation.',
    },
    {
      term: 'Feature Engineering',
      category: 'Data Preprocessing',
      definition: 'The process of selecting, modifying, or creating new features from raw data to improve model performance.',
      example: 'Creating a "price per square foot" feature from "price" and "area" features.',
    },
  ]

  const filteredTerms = terms.filter(
    (term) =>
      term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const categories = Array.from(new Set(terms.map((t) => t.category)))

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 text-blue-600 dark:text-blue-400">
          ML Lexicon
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Your comprehensive dictionary of Machine Learning terms and concepts
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for terms, definitions, or categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSearchTerm(category)}
            className="px-4 py-2 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-lg font-semibold hover:bg-blue-200 dark:hover:bg-blue-900/30 transition-colors"
          >
            {category}
          </button>
        ))}
        <button
          onClick={() => setSearchTerm('')}
          className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
          Clear
        </button>
      </div>

      {/* Terms List */}
      <div className="space-y-6">
        {filteredTerms.length > 0 ? (
          filteredTerms.map((term, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Book className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <h2 className="text-2xl font-bold">{term.term}</h2>
                  </div>
                  <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-full text-sm font-semibold">
                    {term.category}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-yellow-500" />
                  Definition
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {term.definition}
                </p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Example:</h3>
                <p className="text-gray-700 dark:text-gray-300 italic">
                  {term.example}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No terms found matching &quot;{searchTerm}&quot;
            </p>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="mt-12 bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-700 dark:to-blue-800 rounded-2xl p-8 text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Lexicon Statistics</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <div className="text-4xl font-bold mb-2">{terms.length}+</div>
            <div className="text-blue-100">Terms Defined</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">{categories.length}</div>
            <div className="text-blue-100">Categories</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">100%</div>
            <div className="text-blue-100">Coverage</div>
          </div>
        </div>
      </div>
    </div>
  )
}

