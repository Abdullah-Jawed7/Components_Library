"use client"

import { useState } from "react"
import { Info, HelpCircle, Settings, User } from "lucide-react"

export default function Tooltip() {
  const [showTooltip, setShowTooltip] = useState(null)

  const TooltipWrapper = ({ children, content, position = "top", delay = 0 }) => {
    const [isVisible, setIsVisible] = useState(false)
    const [timeoutId, setTimeoutId] = useState(null)

    const showTooltip = () => {
      if (timeoutId) clearTimeout(timeoutId)
      const id = setTimeout(() => setIsVisible(true), delay)
      setTimeoutId(id)
    }

    const hideTooltip = () => {
      if (timeoutId) clearTimeout(timeoutId)
      setIsVisible(false)
    }

    const positionClasses = {
      top: "bottom-full left-1/2 transform -translate-x-1/2 mb-2",
      bottom: "top-full left-1/2 transform -translate-x-1/2 mt-2",
      left: "right-full top-1/2 transform -translate-y-1/2 mr-2",
      right: "left-full top-1/2 transform -translate-y-1/2 ml-2",
    }

    const arrowClasses = {
      top: "top-full left-1/2 transform -translate-x-1/2 border-l-transparent border-r-transparent border-b-transparent border-t-gray-900 dark:border-t-gray-700",
      bottom:
        "bottom-full left-1/2 transform -translate-x-1/2 border-l-transparent border-r-transparent border-t-transparent border-b-gray-900 dark:border-b-gray-700",
      left: "left-full top-1/2 transform -translate-y-1/2 border-t-transparent border-b-transparent border-r-transparent border-l-gray-900 dark:border-l-gray-700",
      right:
        "right-full top-1/2 transform -translate-y-1/2 border-t-transparent border-b-transparent border-l-transparent border-r-gray-900 dark:border-r-gray-700",
    }

    return (
      <div className="relative inline-block">
        <div onMouseEnter={showTooltip} onMouseLeave={hideTooltip} onFocus={showTooltip} onBlur={hideTooltip}>
          {children}
        </div>
        {isVisible && (
          <div
            className={`absolute z-50 px-3 py-2 text-sm text-white bg-gray-900 dark:bg-gray-700 rounded-lg shadow-lg whitespace-nowrap transition-opacity duration-200 ${positionClasses[position]}`}
          >
            {content}
            <div className={`absolute w-0 h-0 border-4 ${arrowClasses[position]}`} />
          </div>
        )}
      </div>
    )
  }

  const InteractiveTooltip = ({ children, content, position = "top" }) => {
    const [isVisible, setIsVisible] = useState(false)

    const positionClasses = {
      top: "bottom-full left-1/2 transform -translate-x-1/2 mb-2",
      bottom: "top-full left-1/2 transform -translate-x-1/2 mt-2",
      left: "right-full top-1/2 transform -translate-y-1/2 mr-2",
      right: "left-full top-1/2 transform -translate-y-1/2 ml-2",
    }

    return (
      <div className="relative inline-block">
        <div onMouseEnter={() => setIsVisible(true)} onMouseLeave={() => setIsVisible(false)}>
          {children}
        </div>
        {isVisible && (
          <div
            className={`absolute z-50 w-64 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg transition-opacity duration-200 ${positionClasses[position]}`}
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
          >
            {content}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-12 p-8">
      {/* Basic Tooltips */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Basic Tooltips</h3>

        <div className="flex flex-wrap gap-8 items-center justify-center">
          <TooltipWrapper content="This tooltip appears on top" position="top">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Hover me (Top)
            </button>
          </TooltipWrapper>

          <TooltipWrapper content="This tooltip appears on the right" position="right">
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
              Hover me (Right)
            </button>
          </TooltipWrapper>

          <TooltipWrapper content="This tooltip appears on the bottom" position="bottom">
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
              Hover me (Bottom)
            </button>
          </TooltipWrapper>

          <TooltipWrapper content="This tooltip appears on the left" position="left">
            <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
              Hover me (Left)
            </button>
          </TooltipWrapper>
        </div>
      </div>

      {/* Icon Tooltips */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Icon Tooltips</h3>

        <div className="flex gap-6 items-center justify-center">
          <TooltipWrapper content="Get help and support">
            <button className="p-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
              <HelpCircle className="h-5 w-5" />
            </button>
          </TooltipWrapper>

          <TooltipWrapper content="Additional information">
            <button className="p-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
              <Info className="h-5 w-5" />
            </button>
          </TooltipWrapper>

          <TooltipWrapper content="Open settings">
            <button className="p-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
              <Settings className="h-5 w-5" />
            </button>
          </TooltipWrapper>

          <TooltipWrapper content="View profile">
            <button className="p-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
              <User className="h-5 w-5" />
            </button>
          </TooltipWrapper>
        </div>
      </div>

      {/* Delayed Tooltips */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Delayed Tooltips</h3>

        <div className="flex gap-6 items-center justify-center">
          <TooltipWrapper content="Appears immediately" delay={0}>
            <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
              No Delay
            </button>
          </TooltipWrapper>

          <TooltipWrapper content="Appears after 500ms" delay={500}>
            <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
              500ms Delay
            </button>
          </TooltipWrapper>

          <TooltipWrapper content="Appears after 1 second" delay={1000}>
            <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
              1s Delay
            </button>
          </TooltipWrapper>
        </div>
      </div>

      {/* Interactive Tooltips */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Interactive Tooltips</h3>

        <div className="flex gap-8 items-center justify-center">
          <InteractiveTooltip
            content={
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">User Profile</h4>
                <div className="flex items-center gap-3 mb-3">
                  <img src="/placeholder.svg?height=40&width=40" alt="User" className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">John Doe</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">john@example.com</p>
                  </div>
                </div>
                <button className="w-full bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors">
                  View Profile
                </button>
              </div>
            }
            position="bottom"
          >
            <button className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <img src="/placeholder.svg?height=32&width=32" alt="User" className="w-8 h-8 rounded-full" />
              <span className="text-gray-700 dark:text-gray-300">John Doe</span>
            </button>
          </InteractiveTooltip>

          <InteractiveTooltip
            content={
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Quick Actions</h4>
                <div className="space-y-2">
                  <button className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                    Edit Profile
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                    Settings
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                    Help
                  </button>
                  <hr className="border-gray-200 dark:border-gray-600" />
                  <button className="w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                    Sign Out
                  </button>
                </div>
              </div>
            }
            position="bottom"
          >
            <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
              Menu
            </button>
          </InteractiveTooltip>
        </div>
      </div>

      {/* Form Field Tooltips */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Form Field Tooltips</h3>

        <div className="max-w-md mx-auto space-y-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Password
              <TooltipWrapper content="Password must be at least 8 characters long and contain uppercase, lowercase, numbers, and special characters">
                <Info className="h-4 w-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
              </TooltipWrapper>
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="Enter your password"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              API Key
              <TooltipWrapper content="You can find your API key in the developer settings. Keep it secure and don't share it publicly.">
                <HelpCircle className="h-4 w-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
              </TooltipWrapper>
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="Enter your API key"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
