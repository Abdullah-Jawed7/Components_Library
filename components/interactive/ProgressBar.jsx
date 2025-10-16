"use client"

import { useState, useEffect } from "react"

export default function ProgressBar() {
  const [linearProgress, setLinearProgress] = useState(0)
  const [circularProgress, setCircularProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setLinearProgress((prev) => (prev >= 100 ? 0 : prev + 1))
      setCircularProgress((prev) => (prev >= 100 ? 0 : prev + 2))
    }, 100)

    return () => clearInterval(interval)
  }, [])

  const LinearProgressBar = ({ value, max = 100, color = "blue", size = "md", showLabel = true, label = "" }) => {
    const percentage = Math.min((value / max) * 100, 100)

    const sizeClasses = {
      sm: "h-2",
      md: "h-3",
      lg: "h-4",
    }

    const colorClasses = {
      blue: "bg-blue-600",
      green: "bg-green-600",
      red: "bg-red-600",
      yellow: "bg-yellow-600",
      purple: "bg-purple-600",
    }

    return (
      <div className="w-full">
        {showLabel && (
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label || `Progress`}</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">{Math.round(percentage)}%</span>
          </div>
        )}
        <div className={`w-full bg-gray-200 dark:bg-gray-700 rounded-full ${sizeClasses[size]}`}>
          <div
            className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full transition-all duration-300 ease-out`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    )
  }

  const CircularProgressBar = ({ value, max = 100, size = 120, strokeWidth = 8, color = "blue", showLabel = true }) => {
    const percentage = Math.min((value / max) * 100, 100)
    const radius = (size - strokeWidth) / 2
    const circumference = radius * 2 * Math.PI
    const strokeDasharray = circumference
    const strokeDashoffset = circumference - (percentage / 100) * circumference

    const colorClasses = {
      blue: "stroke-blue-600",
      green: "stroke-green-600",
      red: "stroke-red-600",
      yellow: "stroke-yellow-600",
      purple: "stroke-purple-600",
    }

    return (
      <div className="relative inline-flex items-center justify-center">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-gray-200 dark:text-gray-700"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={`${colorClasses[color]} transition-all duration-300 ease-out`}
          />
        </svg>
        {showLabel && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-semibold text-gray-900 dark:text-white">{Math.round(percentage)}%</span>
          </div>
        )}
      </div>
    )
  }

  const StepProgress = ({ steps, currentStep }) => {
    return (
      <div className="w-full">
        <div className="flex items-center">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center flex-1">
              <div className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    index < currentStep
                      ? "bg-green-600 text-white"
                      : index === currentStep
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {index < currentStep ? "✓" : index + 1}
                </div>
                <span
                  className={`ml-2 text-sm font-medium ${
                    index <= currentStep ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {step}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-4 rounded ${
                    index < currentStep ? "bg-green-600" : "bg-gray-200 dark:bg-gray-700"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-12">
      {/* Linear Progress Bars */}
      <div className="space-y-8">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Linear Progress Bars</h3>

        <div className="space-y-6">
          <LinearProgressBar value={linearProgress} label="Download Progress" color="blue" />
          <LinearProgressBar value={75} label="Upload Progress" color="green" />
          <LinearProgressBar value={45} label="Processing" color="yellow" />
          <LinearProgressBar value={90} label="Installation" color="purple" size="lg" />
          <LinearProgressBar value={30} label="Backup" color="red" size="sm" />
        </div>
      </div>

      {/* Circular Progress Bars */}
      <div className="space-y-8">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Circular Progress Bars</h3>

        <div className="flex flex-wrap gap-8 justify-center">
          <div className="text-center">
            <CircularProgressBar value={circularProgress} color="blue" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Loading</p>
          </div>
          <div className="text-center">
            <CircularProgressBar value={85} color="green" size={100} strokeWidth={6} />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Complete</p>
          </div>
          <div className="text-center">
            <CircularProgressBar value={60} color="yellow" size={80} strokeWidth={4} />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">In Progress</p>
          </div>
          <div className="text-center">
            <CircularProgressBar value={25} color="red" size={140} strokeWidth={10} />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Failed</p>
          </div>
        </div>
      </div>

      {/* Step Progress */}
      <div className="space-y-8">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Step Progress</h3>

        <div className="space-y-6">
          <StepProgress steps={["Account", "Profile", "Preferences", "Complete"]} currentStep={2} />
          <StepProgress steps={["Order", "Payment", "Shipping", "Delivery"]} currentStep={1} />
          <StepProgress steps={["Setup", "Configuration", "Testing", "Deploy"]} currentStep={3} />
        </div>
      </div>

      {/* Indeterminate Progress */}
      <div className="space-y-8">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Indeterminate Progress</h3>

        <div className="space-y-4">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div className="h-3 bg-blue-600 rounded-full animate-pulse" style={{ width: "40%" }} />
          </div>

          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600 animate-bounce"
              style={{ width: "30%" }}
            />
          </div>

          <div className="flex space-x-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-8 bg-blue-600 rounded animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
