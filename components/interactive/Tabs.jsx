"use client"

import { useState } from "react"

export default function Tabs({ tabs = [], defaultTab = 0, className = "" }) {
  const [activeTab, setActiveTab] = useState(defaultTab)

  const defaultTabs = [
    {
      id: "overview",
      label: "Overview",
      content: (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Project Overview</h3>
          <p className="text-gray-600 dark:text-gray-400">
            This is a comprehensive overview of our project. Here you'll find all the essential information about our
            goals, objectives, and current progress. Our team has been working diligently to deliver exceptional
            results.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 dark:text-blue-100">Completion</h4>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">85%</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <h4 className="font-medium text-green-900 dark:text-green-100">Tasks Done</h4>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">127</p>
            </div>
            <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
              <h4 className="font-medium text-orange-900 dark:text-orange-100">Remaining</h4>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">23</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "analytics",
      label: "Analytics",
      content: (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Analytics Dashboard</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Track your performance with detailed analytics and insights. Monitor key metrics and make data-driven
            decisions.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg text-center">
            <div className="w-full h-64 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg font-medium">Analytics Chart Placeholder</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "settings",
      label: "Settings",
      content: (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Project Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Project Name</label>
              <input
                type="text"
                defaultValue="My Awesome Project"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
              <textarea
                rows={4}
                defaultValue="This is a sample project description that can be edited in the settings tab."
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
              />
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="notifications"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="notifications" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                Enable email notifications
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="public"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="public" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                Make project public
              </label>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "team",
      label: "Team",
      content: (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Team Members</h3>
          <p className="text-gray-600 dark:text-gray-400">Manage your team members and their permissions.</p>
          <div className="space-y-3">
            {[
              { name: "John Doe", role: "Project Manager", avatar: "/placeholder.svg?height=40&width=40" },
              { name: "Jane Smith", role: "Developer", avatar: "/placeholder.svg?height=40&width=40" },
              { name: "Mike Johnson", role: "Designer", avatar: "/placeholder.svg?height=40&width=40" },
            ].map((member, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <img
                    src={member.avatar || "/placeholder.svg"}
                    alt={member.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{member.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{member.role}</p>
                  </div>
                </div>
                <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium">
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ]

  const tabItems = tabs.length > 0 ? tabs : defaultTabs

  return (
    <div className={`w-full max-w-6xl mx-auto ${className}`}>
      {/* Tab Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8 overflow-x-auto">
          {tabItems.map((tab, index) => (
            <button
              key={tab.id || index}
              onClick={() => setActiveTab(index)}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === index
                  ? "border-blue-600 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="py-6">
        <div className="transition-all duration-300 ease-in-out">
          {tabItems[activeTab] && tabItems[activeTab].content}
        </div>
      </div>
    </div>
  )
}
