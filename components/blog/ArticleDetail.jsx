"use client"

import { useState } from "react"
import { Heart, Share2, Bookmark, Twitter, Facebook, Linkedin, Copy, Check } from "lucide-react"

const ArticleDetail = ({ article }) => {
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [showComments, setShowComments] = useState(true)
  const [newComment, setNewComment] = useState("")
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "John Doe",
      avatar: "/placeholder.svg?height=40&width=40",
      content: "Great article! Very informative and well-written.",
      timestamp: "2 hours ago",
      likes: 5,
    },
    {
      id: 2,
      author: "Jane Smith",
      avatar: "/placeholder.svg?height=40&width=40",
      content: "Thanks for sharing this. I learned a lot from your insights.",
      timestamp: "4 hours ago",
      likes: 3,
    },
  ])
  const [showShareMenu, setShowShareMenu] = useState(false)
  const [copied, setCopied] = useState(false)

  // Default article data if none provided
  const defaultArticle = {
    id: 1,
    title: "Building Scalable React Applications: Best Practices and Patterns",
    content: `
      <p>React has revolutionized the way we build user interfaces, but as applications grow in complexity, maintaining scalability becomes crucial. In this comprehensive guide, we'll explore the best practices and patterns that will help you build maintainable, performant React applications.</p>
      
      <h2>Component Architecture</h2>
      <p>The foundation of any scalable React application lies in its component architecture. By following established patterns and principles, you can create components that are reusable, testable, and easy to maintain.</p>
      
      <h3>Single Responsibility Principle</h3>
      <p>Each component should have a single, well-defined responsibility. This makes components easier to understand, test, and maintain. When a component starts doing too many things, it's time to break it down into smaller, more focused components.</p>
      
      <h3>Composition over Inheritance</h3>
      <p>React favors composition over inheritance. Instead of creating complex inheritance hierarchies, compose your UI from smaller, reusable components. This approach leads to more flexible and maintainable code.</p>
      
      <h2>State Management</h2>
      <p>As your application grows, managing state becomes increasingly important. Choose the right state management solution based on your application's needs:</p>
      
      <ul>
        <li><strong>Local State:</strong> Use useState for component-specific state</li>
        <li><strong>Context API:</strong> For sharing state across multiple components</li>
        <li><strong>Redux/Zustand:</strong> For complex global state management</li>
      </ul>
      
      <h2>Performance Optimization</h2>
      <p>Performance is crucial for user experience. Here are key strategies to optimize your React applications:</p>
      
      <blockquote>
        "Premature optimization is the root of all evil, but when done right, optimization can significantly improve user experience."
      </blockquote>
      
      <p>Remember to measure before optimizing, and focus on the bottlenecks that actually impact your users.</p>
    `,
    author: {
      name: "Alex Johnson",
      avatar: "/placeholder.svg?height=50&width=50",
      bio: "Senior Frontend Developer with 8+ years of experience in React and modern web technologies.",
    },
    publishedAt: "March 15, 2024",
    readTime: "8 min read",
    tags: ["React", "JavaScript", "Frontend", "Best Practices"],
    likes: 142,
    comments: 23,
    shares: 18,
  }

  const currentArticle = article || defaultArticle

  const handleLike = () => {
    setIsLiked(!isLiked)
  }

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
  }

  const handleCommentSubmit = (e) => {
    e.preventDefault()
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        author: "Current User",
        avatar: "/placeholder.svg?height=40&width=40",
        content: newComment,
        timestamp: "Just now",
        likes: 0,
      }
      setComments([comment, ...comments])
      setNewComment("")
    }
  }

  const handleShare = (platform) => {
    const url = window.location.href
    const title = currentArticle.title

    switch (platform) {
      case "twitter":
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`)
        break
      case "facebook":
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`)
        break
      case "linkedin":
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`)
        break
      case "copy":
        navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
        break
    }
    setShowShareMenu(false)
  }

  return (
    <article className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      {/* Article Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            {currentArticle.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{currentArticle.readTime}</div>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">{currentArticle.title}</h1>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img
              src={currentArticle.author.avatar || "/placeholder.svg"}
              alt={currentArticle.author.name}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">{currentArticle.author.name}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{currentArticle.publishedAt}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                isLiked
                  ? "bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
              <span>{currentArticle.likes + (isLiked ? 1 : 0)}</span>
            </button>

            <button
              onClick={handleBookmark}
              className={`p-2 rounded-lg transition-colors ${
                isBookmarked
                  ? "bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              <Bookmark className={`w-5 h-5 ${isBookmarked ? "fill-current" : ""}`} />
            </button>

            <div className="relative">
              <button
                onClick={() => setShowShareMenu(!showShareMenu)}
                className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </button>

              {showShareMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10">
                  <div className="py-2">
                    <button
                      onClick={() => handleShare("twitter")}
                      className="flex items-center space-x-3 w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <Twitter className="w-4 h-4 text-blue-400" />
                      <span>Share on Twitter</span>
                    </button>
                    <button
                      onClick={() => handleShare("facebook")}
                      className="flex items-center space-x-3 w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <Facebook className="w-4 h-4 text-blue-600" />
                      <span>Share on Facebook</span>
                    </button>
                    <button
                      onClick={() => handleShare("linkedin")}
                      className="flex items-center space-x-3 w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <Linkedin className="w-4 h-4 text-blue-700" />
                      <span>Share on LinkedIn</span>
                    </button>
                    <button
                      onClick={() => handleShare("copy")}
                      className="flex items-center space-x-3 w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? "Copied!" : "Copy Link"}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="p-6">
        <div
          className="prose prose-lg dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: currentArticle.content }}
        />
      </div>

      {/* Comments Section */}
      <div className="border-t border-gray-200 dark:border-gray-700">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Comments ({comments.length})</h3>
            <button
              onClick={() => setShowComments(!showComments)}
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              {showComments ? "Hide" : "Show"} Comments
            </button>
          </div>

          {showComments && (
            <div className="space-y-6">
              {/* Comment Form */}
              <form onSubmit={handleCommentSubmit} className="space-y-4">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!newComment.trim()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Post Comment
                  </button>
                </div>
              </form>

              {/* Comments List */}
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex space-x-4">
                    <img
                      src={comment.avatar || "/placeholder.svg"}
                      alt={comment.author}
                      className="w-10 h-10 rounded-full flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900 dark:text-white">{comment.author}</h4>
                          <span className="text-sm text-gray-500 dark:text-gray-400">{comment.timestamp}</span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">{comment.content}</p>
                      </div>
                      <div className="flex items-center space-x-4 mt-2">
                        <button className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">
                          <Heart className="w-4 h-4" />
                          <span>{comment.likes}</span>
                        </button>
                        <button className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-500">Reply</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export default ArticleDetail
