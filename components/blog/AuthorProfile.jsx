"use client"

import { useState } from "react"
import { MapPin, Calendar, ExternalLink, Twitter, Github, Linkedin } from "lucide-react"

const AuthorProfile = ({ author, showArticles = true }) => {
  const [activeTab, setActiveTab] = useState("about")

  // Default author data if none provided
  const defaultAuthor = {
    id: 1,
    name: "Alex Johnson",
    avatar: "/placeholder.svg?height=120&width=120",
    bio: "Senior Frontend Developer with 8+ years of experience in React and modern web technologies. Passionate about creating scalable applications and sharing knowledge with the developer community.",
    location: "San Francisco, CA",
    joinedDate: "January 2020",
    followers: 1250,
    following: 340,
    articlesCount: 42,
    totalViews: "125K",
    expertise: ["React", "JavaScript", "TypeScript", "Node.js", "GraphQL", "AWS"],
    social: {
      twitter: "https://twitter.com/alexjohnson",
      github: "https://github.com/alexjohnson",
      linkedin: "https://linkedin.com/in/alexjohnson",
      website: "https://alexjohnson.dev",
    },
    recentArticles: [
      {
        id: 1,
        title: "Building Scalable React Applications",
        publishedAt: "2 days ago",
        views: 1200,
        likes: 45,
      },
      {
        id: 2,
        title: "Advanced TypeScript Patterns",
        publishedAt: "1 week ago",
        views: 890,
        likes: 32,
      },
      {
        id: 3,
        title: "GraphQL Best Practices",
        publishedAt: "2 weeks ago",
        views: 1500,
        likes: 67,
      },
    ],
    achievements: [
      { title: "Top Writer", description: "React & JavaScript", icon: "🏆" },
      { title: "Community Leader", description: "1000+ followers", icon: "👥" },
      { title: "Consistent Publisher", description: "50+ articles", icon: "📝" },
    ],
  }

  const currentAuthor = author || defaultAuthor
  const [isFollowing, setIsFollowing] = useState(false)

  const handleFollow = () => {
    setIsFollowing(!isFollowing)
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      {/* Header Section */}
      <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 p-6">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
          <div className="relative">
            <img
              src={currentAuthor.avatar || "/placeholder.svg"}
              alt={currentAuthor.name}
              className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg"
            />
            <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-2 border-white"></div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{currentAuthor.name}</h1>
            <p className="text-blue-100 mb-4 max-w-2xl">{currentAuthor.bio}</p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-blue-100 text-sm">
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{currentAuthor.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>Joined {currentAuthor.joinedDate}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center space-y-4">
            <button
              onClick={handleFollow}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                isFollowing
                  ? "bg-white text-blue-600 hover:bg-gray-100"
                  : "bg-blue-600 text-white hover:bg-blue-700 border-2 border-white"
              }`}
            >
              {isFollowing ? "Following" : "Follow"}
            </button>

            {/* Social Links */}
            <div className="flex space-x-3">
              {currentAuthor.social.twitter && (
                <a
                  href={currentAuthor.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-blue-200 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              {currentAuthor.social.github && (
                <a
                  href={currentAuthor.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-blue-200 transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
              )}
              {currentAuthor.social.linkedin && (
                <a
                  href={currentAuthor.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-blue-200 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {currentAuthor.social.website && (
                <a
                  href={currentAuthor.social.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-blue-200 transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-gray-50 dark:bg-gray-700">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {currentAuthor.followers.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Followers</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{currentAuthor.following}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Following</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{currentAuthor.articlesCount}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Articles</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{currentAuthor.totalViews}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Total Views</div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8 px-6">
          {["about", "articles", "achievements"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-1 border-b-2 font-medium text-sm capitalize transition-colors ${
                activeTab === tab
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === "about" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {currentAuthor.expertise.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">About</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{currentAuthor.bio}</p>
            </div>
          </div>
        )}

        {activeTab === "articles" && showArticles && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Articles</h3>
            <div className="space-y-4">
              {currentAuthor.recentArticles.map((article) => (
                <div
                  key={article.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-1">{article.title}</h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <span>{article.publishedAt}</span>
                      <span>{article.views} views</span>
                      <span>{article.likes} likes</span>
                    </div>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400" />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "achievements" && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Achievements</h3>
            <div className="grid gap-4">
              {currentAuthor.achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl">{achievement.icon}</div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{achievement.title}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AuthorProfile
