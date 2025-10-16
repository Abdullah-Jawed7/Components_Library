"use client"

import { useState } from "react"
import { Search, TrendingUp, Hash } from "lucide-react"

const TagCloud = ({ tags, onTagClick, selectedTags = [] }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [viewMode, setViewMode] = useState("cloud") // cloud, list, trending

  // Default tags data if none provided
  const defaultTags = [
    { name: "React", count: 245, trending: true, color: "blue" },
    { name: "JavaScript", count: 189, trending: true, color: "yellow" },
    { name: "TypeScript", count: 156, trending: false, color: "blue" },
    { name: "Node.js", count: 134, trending: true, color: "green" },
    { name: "CSS", count: 123, trending: false, color: "blue" },
    { name: "HTML", count: 98, trending: false, color: "orange" },
    { name: "Vue.js", count: 87, trending: false, color: "green" },
    { name: "Angular", count: 76, trending: false, color: "red" },
    { name: "Python", count: 145, trending: true, color: "blue" },
    { name: "GraphQL", count: 65, trending: true, color: "pink" },
    { name: "MongoDB", count: 89, trending: false, color: "green" },
    { name: "PostgreSQL", count: 78, trending: false, color: "blue" },
    { name: "AWS", count: 92, trending: true, color: "orange" },
    { name: "Docker", count: 67, trending: false, color: "blue" },
    { name: "Kubernetes", count: 45, trending: true, color: "blue" },
    { name: "Machine Learning", count: 56, trending: true, color: "purple" },
    { name: "AI", count: 78, trending: true, color: "purple" },
    { name: "Blockchain", count: 34, trending: false, color: "yellow" },
    { name: "Web3", count: 29, trending: true, color: "purple" },
    { name: "DevOps", count: 67, trending: false, color: "blue" },
    { name: "Testing", count: 89, trending: false, color: "green" },
    { name: "Performance", count: 45, trending: false, color: "red" },
    { name: "Security", count: 67, trending: true, color: "red" },
    { name: "Mobile", count: 78, trending: false, color: "blue" },
    { name: "Design", count: 56, trending: false, color: "pink" },
  ]

  const currentTags = tags || defaultTags

  // Filter tags based on search term
  const filteredTags = currentTags.filter((tag) => tag.name.toLowerCase().includes(searchTerm.toLowerCase()))

  // Sort tags for different views
  const getSortedTags = () => {
    switch (viewMode) {
      case "trending":
        return [...filteredTags].sort((a, b) => {
          if (a.trending && !b.trending) return -1
          if (!a.trending && b.trending) return 1
          return b.count - a.count
        })
      case "list":
        return [...filteredTags].sort((a, b) => b.count - a.count)
      default:
        return filteredTags
    }
  }

  const sortedTags = getSortedTags()

  // Get font size based on tag count for cloud view
  const getFontSize = (count) => {
    const maxCount = Math.max(...currentTags.map((tag) => tag.count))
    const minCount = Math.min(...currentTags.map((tag) => tag.count))
    const ratio = (count - minCount) / (maxCount - minCount)
    return Math.max(0.75, Math.min(2, 0.75 + ratio * 1.25))
  }

  // Get color classes based on tag color
  const getColorClasses = (color, isSelected) => {
    const colors = {
      blue: isSelected
        ? "bg-blue-600 text-white"
        : "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 hover:bg-blue-200 dark:hover:bg-blue-800",
      green: isSelected
        ? "bg-green-600 text-white"
        : "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 hover:bg-green-200 dark:hover:bg-green-800",
      red: isSelected
        ? "bg-red-600 text-white"
        : "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 hover:bg-red-200 dark:hover:bg-red-800",
      yellow: isSelected
        ? "bg-yellow-600 text-white"
        : "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 hover:bg-yellow-200 dark:hover:bg-yellow-800",
      purple: isSelected
        ? "bg-purple-600 text-white"
        : "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 hover:bg-purple-200 dark:hover:bg-purple-800",
      pink: isSelected
        ? "bg-pink-600 text-white"
        : "bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 hover:bg-pink-200 dark:hover:bg-pink-800",
      orange: isSelected
        ? "bg-orange-600 text-white"
        : "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 hover:bg-orange-200 dark:hover:bg-orange-800",
    }
    return colors[color] || colors.blue
  }

  const handleTagClick = (tag) => {
    if (onTagClick) {
      onTagClick(tag)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div className="flex items-center space-x-2 mb-4 sm:mb-0">
          <Hash className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Popular Tags</h2>
        </div>

        {/* View Mode Toggles */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode("cloud")}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              viewMode === "cloud"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            Cloud
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              viewMode === "list"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            List
          </button>
          <button
            onClick={() => setViewMode("trending")}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1 ${
              viewMode === "trending"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Trending</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search tags..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Tags Display */}
      {viewMode === "cloud" && (
        <div className="flex flex-wrap gap-3 justify-center">
          {sortedTags.map((tag) => {
            const isSelected = selectedTags.includes(tag.name)
            const fontSize = getFontSize(tag.count)
            return (
              <button
                key={tag.name}
                onClick={() => handleTagClick(tag)}
                className={`px-3 py-1 rounded-full font-medium transition-all duration-200 transform hover:scale-105 ${getColorClasses(tag.color, isSelected)}`}
                style={{ fontSize: `${fontSize}rem` }}
              >
                {tag.name}
                <span className="ml-1 text-xs opacity-75">{tag.count}</span>
                {tag.trending && <TrendingUp className="inline-block w-3 h-3 ml-1" />}
              </button>
            )
          })}
        </div>
      )}

      {viewMode === "list" && (
        <div className="space-y-2">
          {sortedTags.map((tag) => {
            const isSelected = selectedTags.includes(tag.name)
            return (
              <button
                key={tag.name}
                onClick={() => handleTagClick(tag)}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                  isSelected
                    ? "bg-blue-100 dark:bg-blue-900 border-2 border-blue-500"
                    : "bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded text-xs ${getColorClasses(tag.color, false)}`}>{tag.name}</span>
                  {tag.trending && (
                    <div className="flex items-center space-x-1 text-orange-500">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-xs font-medium">Trending</span>
                    </div>
                  )}
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{tag.count} articles</span>
              </button>
            )
          })}
        </div>
      )}

      {viewMode === "trending" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sortedTags
            .filter((tag) => tag.trending)
            .map((tag, index) => {
              const isSelected = selectedTags.includes(tag.name)
              return (
                <button
                  key={tag.name}
                  onClick={() => handleTagClick(tag)}
                  className={`flex items-center justify-between p-4 rounded-lg transition-all duration-200 transform hover:scale-105 ${
                    isSelected
                      ? "bg-blue-100 dark:bg-blue-900 border-2 border-blue-500"
                      : "bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900 dark:to-red-900 hover:from-orange-100 hover:to-red-100 dark:hover:from-orange-800 dark:hover:to-red-800"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-orange-500 text-white rounded-full text-sm font-bold">
                      {index + 1}
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-gray-900 dark:text-white">{tag.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{tag.count} articles</div>
                    </div>
                  </div>
                  <TrendingUp className="w-5 h-5 text-orange-500" />
                </button>
              )
            })}
        </div>
      )}

      {/* No Results */}
      {sortedTags.length === 0 && (
        <div className="text-center py-8">
          <Hash className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No tags found matching "{searchTerm}"</p>
        </div>
      )}

      {/* Selected Tags Summary */}
      {selectedTags.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Selected: {selectedTags.length} tag{selectedTags.length !== 1 ? "s" : ""}
            </span>
            <button
              onClick={() => onTagClick && onTagClick(null)}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              Clear all
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TagCloud
