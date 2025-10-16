"use client"

import { useState } from "react"
import { Calendar, Clock, Tag, Search } from "lucide-react"

export default function ArticleListing() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedTag, setSelectedTag] = useState("")
  const [sortBy, setSortBy] = useState("newest")

  const articles = [
    {
      id: 1,
      title: "Getting Started with React Hooks: A Comprehensive Guide",
      excerpt:
        "Learn how to use React Hooks effectively in your applications. This comprehensive guide covers useState, useEffect, and custom hooks with practical examples.",
      content: "Full article content here...",
      author: {
        name: "Sarah Johnson",
        avatar: "/placeholder.svg?height=40&width=40",
        bio: "Frontend Developer & Tech Writer",
      },
      category: "Development",
      tags: ["React", "JavaScript", "Frontend"],
      publishedAt: "2024-01-15",
      readTime: "8 min read",
      image: "/placeholder.svg?height=200&width=400",
      featured: true,
      views: 1250,
      likes: 89,
    },
    {
      id: 2,
      title: "The Future of Web Development: Trends to Watch in 2024",
      excerpt:
        "Explore the latest trends shaping web development in 2024, from AI integration to new frameworks and tools that are changing how we build applications.",
      content: "Full article content here...",
      author: {
        name: "Michael Chen",
        avatar: "/placeholder.svg?height=40&width=40",
        bio: "Full Stack Developer",
      },
      category: "Technology",
      tags: ["Web Development", "Trends", "AI"],
      publishedAt: "2024-01-12",
      readTime: "6 min read",
      image: "/placeholder.svg?height=200&width=400",
      featured: false,
      views: 892,
      likes: 67,
    },
    {
      id: 3,
      title: "Building Scalable APIs with Node.js and Express",
      excerpt:
        "Learn best practices for building robust and scalable APIs using Node.js and Express. Cover authentication, error handling, and performance optimization.",
      content: "Full article content here...",
      author: {
        name: "Emily Rodriguez",
        avatar: "/placeholder.svg?height=40&width=40",
        bio: "Backend Engineer",
      },
      category: "Development",
      tags: ["Node.js", "API", "Backend"],
      publishedAt: "2024-01-10",
      readTime: "12 min read",
      image: "/placeholder.svg?height=200&width=400",
      featured: false,
      views: 1456,
      likes: 123,
    },
    {
      id: 4,
      title: "CSS Grid vs Flexbox: When to Use Which",
      excerpt:
        "Understanding the differences between CSS Grid and Flexbox, and knowing when to use each layout method for optimal results in your web projects.",
      content: "Full article content here...",
      author: {
        name: "David Thompson",
        avatar: "/placeholder.svg?height=40&width=40",
        bio: "UI/UX Designer",
      },
      category: "Design",
      tags: ["CSS", "Layout", "Design"],
      publishedAt: "2024-01-08",
      readTime: "5 min read",
      image: "/placeholder.svg?height=200&width=400",
      featured: false,
      views: 743,
      likes: 45,
    },
    {
      id: 5,
      title: "Database Design Principles for Modern Applications",
      excerpt:
        "Essential database design principles every developer should know. Learn about normalization, indexing, and optimization techniques for better performance.",
      content: "Full article content here...",
      author: {
        name: "Lisa Wang",
        avatar: "/placeholder.svg?height=40&width=40",
        bio: "Database Architect",
      },
      category: "Database",
      tags: ["Database", "SQL", "Performance"],
      publishedAt: "2024-01-05",
      readTime: "10 min read",
      image: "/placeholder.svg?height=200&width=400",
      featured: true,
      views: 2103,
      likes: 178,
    },
    {
      id: 6,
      title: "Mobile-First Design: Best Practices and Examples",
      excerpt:
        "Discover mobile-first design principles and see real-world examples of how to create responsive, user-friendly mobile experiences.",
      content: "Full article content here...",
      author: {
        name: "James Miller",
        avatar: "/placeholder.svg?height=40&width=40",
        bio: "Mobile UX Designer",
      },
      category: "Design",
      tags: ["Mobile", "UX", "Responsive"],
      publishedAt: "2024-01-03",
      readTime: "7 min read",
      image: "/placeholder.svg?height=200&width=400",
      featured: false,
      views: 567,
      likes: 34,
    },
  ]

  const categories = ["All", "Development", "Technology", "Design", "Database"]
  const allTags = [
    "React",
    "JavaScript",
    "Frontend",
    "Web Development",
    "Trends",
    "AI",
    "Node.js",
    "API",
    "Backend",
    "CSS",
    "Layout",
    "Database",
    "SQL",
    "Performance",
    "Mobile",
    "UX",
    "Responsive",
  ]

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const ArticleCard = ({ article, featured = false }) => (
    <article
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow ${featured ? "lg:col-span-2" : ""}`}
    >
      <div className={`${featured ? "lg:flex" : ""}`}>
        <div className={`${featured ? "lg:w-1/2" : ""} relative`}>
          <img
            src={article.image || "/placeholder.svg"}
            alt={article.title}
            className={`w-full object-cover ${featured ? "h-64 lg:h-full" : "h-48"}`}
          />
          {article.featured && (
            <div className="absolute top-4 left-4">
              <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-medium">Featured</span>
            </div>
          )}
        </div>

        <div className={`p-6 ${featured ? "lg:w-1/2 lg:flex lg:flex-col lg:justify-between" : ""}`}>
          <div>
            <div className="flex items-center gap-4 mb-3">
              <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">{article.category}</span>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <Calendar className="h-4 w-4 mr-1" />
                {formatDate(article.publishedAt)}
              </div>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <Clock className="h-4 w-4 mr-1" />
                {article.readTime}
              </div>
            </div>

            <h2
              className={`font-bold text-gray-900 dark:text-white mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer ${featured ? "text-2xl" : "text-xl"}`}
            >
              {article.title}
            </h2>

            <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{article.excerpt}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {article.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 cursor-pointer transition-colors"
                >
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <img
                src={article.author.avatar || "/placeholder.svg"}
                alt={article.author.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{article.author.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{article.author.bio}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span>{article.views} views</span>
              <span>{article.likes} likes</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Blog Articles</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Discover insights, tutorials, and the latest trends in technology and development
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Categories</option>
              {categories.slice(1).map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Tags</option>
              {allTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="popular">Most Popular</option>
              <option value="trending">Trending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Featured Articles */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Featured Articles</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {articles
            .filter((article) => article.featured)
            .map((article) => (
              <ArticleCard key={article.id} article={article} featured={true} />
            ))}
        </div>
      </div>

      {/* All Articles */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Latest Articles</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Showing {articles.length} articles</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles
            .filter((article) => !article.featured)
            .map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center">
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed dark:text-white">
            Previous
          </button>
          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              className={`px-4 py-2 text-sm rounded-lg ${
                page === 1
                  ? "bg-blue-600 text-white"
                  : "border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white"
              }`}
            >
              {page}
            </button>
          ))}
          <button className="px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
