"use client"

import { useState } from "react"
import { BarChart3, LineChart, PieChart, TrendingUp } from "lucide-react"

export default function ChartContainer() {
  const [activeChart, setActiveChart] = useState("line")

  const chartTypes = [
    { id: "line", label: "Line Chart", icon: LineChart },
    { id: "bar", label: "Bar Chart", icon: BarChart3 },
    { id: "pie", label: "Pie Chart", icon: PieChart },
  ]

  // Mock data for demonstration
  const data = {
    line: [
      { month: "Jan", value: 400 },
      { month: "Feb", value: 300 },
      { month: "Mar", value: 600 },
      { month: "Apr", value: 800 },
      { month: "May", value: 500 },
      { month: "Jun", value: 900 },
    ],
    bar: [
      { category: "Product A", value: 65 },
      { category: "Product B", value: 45 },
      { category: "Product C", value: 80 },
      { category: "Product D", value: 35 },
    ],
    pie: [
      { label: "Desktop", value: 60, color: "bg-blue-500" },
      { label: "Mobile", value: 30, color: "bg-green-500" },
      { label: "Tablet", value: 10, color: "bg-yellow-500" },
    ],
  }

  const LineChartComponent = () => (
    <div className="h-64 flex items-end justify-between px-4 pb-4">
      {data.line.map((item, index) => (
        <div key={index} className="flex flex-col items-center">
          <div
            className="w-8 bg-blue-500 rounded-t mb-2 transition-all duration-300 hover:bg-blue-600"
            style={{ height: `${(item.value / 1000) * 200}px` }}
          />
          <span className="text-xs text-gray-500 dark:text-gray-400">{item.month}</span>
        </div>
      ))}
    </div>
  )

  const BarChartComponent = () => (
    <div className="h-64 flex flex-col justify-between p-4">
      {data.bar.map((item, index) => (
        <div key={index} className="flex items-center mb-3">
          <div className="w-20 text-sm text-gray-600 dark:text-gray-400">{item.category}</div>
          <div className="flex-1 mx-3">
            <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-4">
              <div
                className="bg-green-500 h-4 rounded-full transition-all duration-300"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
          <div className="w-10 text-sm text-gray-600 dark:text-gray-400">{item.value}%</div>
        </div>
      ))}
    </div>
  )

  const PieChartComponent = () => (
    <div className="h-64 flex items-center justify-center">
      <div className="relative">
        <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 via-green-500 to-yellow-500 flex items-center justify-center">
          <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center">
            <span className="text-lg font-semibold text-gray-900 dark:text-white">100%</span>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          {data.pie.map((item, index) => (
            <div key={index} className="flex items-center">
              <div className={`w-3 h-3 rounded-full ${item.color} mr-2`} />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {item.label}: {item.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderChart = () => {
    switch (activeChart) {
      case "line":
        return <LineChartComponent />
      case "bar":
        return <BarChartComponent />
      case "pie":
        return <PieChartComponent />
      default:
        return <LineChartComponent />
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Analytics Overview</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Track your key metrics and performance</p>
          </div>

          <div className="flex items-center gap-2">
            {chartTypes.map((chart) => {
              const Icon = chart.icon
              return (
                <button
                  key={chart.id}
                  onClick={() => setActiveChart(chart.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeChart === chart.id
                      ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                      : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {chart.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="p-6">{renderChart()}</div>

      <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
            <TrendingUp className="h-4 w-4" />
            <span>+12.5% from last month</span>
          </div>
          <button className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium">
            View detailed report
          </button>
        </div>
      </div>
    </div>
  )
}
