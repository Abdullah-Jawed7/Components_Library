"use client"

import { useState, useEffect } from "react"

export default function LoadingIndicator() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 10))
    }, 500)

    return () => clearInterval(interval)
  }, [])

  const SpinnerLoader = ({ size = "md", color = "blue" }) => {
    const sizeClasses = {
      sm: "h-4 w-4",
      md: "h-8 w-8",
      lg: "h-12 w-12",
      xl: "h-16 w-16",
    }

    const colorClasses = {
      blue: "border-blue-600",
      green: "border-green-600",
      red: "border-red-600",
      yellow: "border-yellow-600",
      purple: "border-purple-600",
      gray: "border-gray-600",
    }

    return (
      <div
        className={`animate-spin rounded-full border-2 border-gray-300 dark:border-gray-600 ${sizeClasses[size]} ${colorClasses[color]}`}
        style={{ borderTopColor: "transparent" }}
      />
    )
  }

  const DotsLoader = ({ size = "md", color = "blue" }) => {
    const sizeClasses = {
      sm: "h-2 w-2",
      md: "h-3 w-3",
      lg: "h-4 w-4",
    }

    const colorClasses = {
      blue: "bg-blue-600",
      green: "bg-green-600",
      red: "bg-red-600",
      yellow: "bg-yellow-600",
      purple: "bg-purple-600",
      gray: "bg-gray-600",
    }

    return (
      <div className="flex space-x-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full animate-bounce`}
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    )
  }

  const PulseLoader = ({ size = "md", color = "blue" }) => {
    const sizeClasses = {
      sm: "h-8 w-8",
      md: "h-12 w-12",
      lg: "h-16 w-16",
    }

    const colorClasses = {
      blue: "bg-blue-600",
      green: "bg-green-600",
      red: "bg-red-600",
      yellow: "bg-yellow-600",
      purple: "bg-purple-600",
      gray: "bg-gray-600",
    }

    return <div className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full animate-pulse`} />
  }

  const BarsLoader = ({ size = "md", color = "blue" }) => {
    const sizeClasses = {
      sm: "h-4",
      md: "h-6",
      lg: "h-8",
    }

    const colorClasses = {
      blue: "bg-blue-600",
      green: "bg-green-600",
      red: "bg-red-600",
      yellow: "bg-yellow-600",
      purple: "bg-purple-600",
      gray: "bg-gray-600",
    }

    return (
      <div className="flex space-x-1 items-end">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`w-1 ${sizeClasses[size]} ${colorClasses[color]} animate-pulse`}
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    )
  }

  const SkeletonLoader = () => {
    return (
      <div className="animate-pulse space-y-4">
        <div className="flex items-center space-x-4">
          <div className="rounded-full bg-gray-300 dark:bg-gray-600 h-12 w-12" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4" />
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded" />
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6" />
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-4/6" />
        </div>
      </div>
    )
  }

  const CardSkeletonLoader = () => {
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 animate-pulse">
        <div className="h-48 bg-gray-300 dark:bg-gray-600 rounded-lg mb-4" />
        <div className="space-y-3">
          <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-3/4" />
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded" />
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6" />
          <div className="flex items-center justify-between mt-4">
            <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-20" />
            <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-24" />
          </div>
        </div>
      </div>
    )
  }

  const ProgressLoader = ({ value, showPercentage = true }) => {
    return (
      <div className="w-full">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Loading...</span>
          {showPercentage && <span className="text-sm text-gray-500 dark:text-gray-400">{value}%</span>}
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${value}%` }}
          />
        </div>
      </div>
    )
  }

  const ButtonLoader = ({ loading, children, ...props }) => {
    return (
      <button
        {...props}
        disabled={loading}
        className={`flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-colors ${
          loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white"
        }`}
      >
        {loading && <SpinnerLoader size="sm" color="gray" />}
        <span className={loading ? "ml-2" : ""}>{children}</span>
      </button>
    )
  }

  return (
    <div className="space-y-12">
      {/* Spinner Loaders */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Spinner Loaders</h3>
        <div className="flex flex-wrap gap-8 items-center justify-center">
          <div className="text-center">
            <SpinnerLoader size="sm" color="blue" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Small</p>
          </div>
          <div className="text-center">
            <SpinnerLoader size="md" color="green" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Medium</p>
          </div>
          <div className="text-center">
            <SpinnerLoader size="lg" color="purple" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Large</p>
          </div>
          <div className="text-center">
            <SpinnerLoader size="xl" color="red" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Extra Large</p>
          </div>
        </div>
      </div>

      {/* Dots Loaders */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Dots Loaders</h3>
        <div className="flex flex-wrap gap-8 items-center justify-center">
          <div className="text-center">
            <DotsLoader size="sm" color="blue" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Small</p>
          </div>
          <div className="text-center">
            <DotsLoader size="md" color="green" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Medium</p>
          </div>
          <div className="text-center">
            <DotsLoader size="lg" color="yellow" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Large</p>
          </div>
        </div>
      </div>

      {/* Pulse Loaders */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Pulse Loaders</h3>
        <div className="flex flex-wrap gap-8 items-center justify-center">
          <div className="text-center">
            <PulseLoader size="sm" color="blue" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Small</p>
          </div>
          <div className="text-center">
            <PulseLoader size="md" color="purple" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Medium</p>
          </div>
          <div className="text-center">
            <PulseLoader size="lg" color="red" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Large</p>
          </div>
        </div>
      </div>

      {/* Bars Loaders */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Bars Loaders</h3>
        <div className="flex flex-wrap gap-8 items-center justify-center">
          <div className="text-center">
            <BarsLoader size="sm" color="blue" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Small</p>
          </div>
          <div className="text-center">
            <BarsLoader size="md" color="green" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Medium</p>
          </div>
          <div className="text-center">
            <BarsLoader size="lg" color="yellow" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Large</p>
          </div>
        </div>
      </div>

      {/* Progress Loaders */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Progress Loaders</h3>
        <div className="space-y-4 max-w-md mx-auto">
          <ProgressLoader value={progress} />
          <ProgressLoader value={75} showPercentage={false} />
          <ProgressLoader value={45} />
        </div>
      </div>

      {/* Skeleton Loaders */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Skeleton Loaders</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <h4 className="font-medium text-gray-900 dark:text-white mb-4">Content Skeleton</h4>
            <SkeletonLoader />
          </div>
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-4">Card Skeleton</h4>
            <CardSkeletonLoader />
          </div>
        </div>
      </div>

      {/* Button Loaders */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Button Loaders</h3>
        <div className="flex flex-wrap gap-4 justify-center">
          <ButtonLoader loading={false}>Normal Button</ButtonLoader>
          <ButtonLoader loading={true}>Loading Button</ButtonLoader>
          <button className="flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <SpinnerLoader size="sm" color="gray" />
            <span className="ml-2">Processing...</span>
          </button>
        </div>
      </div>

      {/* Full Page Loader */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Full Page Loader</h3>
        <div className="relative bg-gray-100 dark:bg-gray-800 rounded-lg h-64 overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-gray-900 bg-opacity-75 dark:bg-opacity-75 flex items-center justify-center">
            <div className="text-center">
              <SpinnerLoader size="lg" color="blue" />
              <p className="mt-4 text-lg font-medium text-gray-900 dark:text-white">Loading...</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Please wait while we load your content</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
