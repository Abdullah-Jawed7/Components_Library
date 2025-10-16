"use client"

import { useState, useRef, useEffect } from "react"
import { Calendar, Clock, ChevronLeft, ChevronRight, X } from "lucide-react"

const DateTimePicker = ({
  onChange,
  value,
  placeholder = "Select date and time",
  format = "datetime", // "date", "time", "datetime"
  minDate,
  maxDate,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(value ? new Date(value) : null)
  const [viewDate, setViewDate] = useState(new Date())
  const [activeTab, setActiveTab] = useState("date")
  const [timeInput, setTimeInput] = useState({
    hours: selectedDate ? selectedDate.getHours() : 12,
    minutes: selectedDate ? selectedDate.getMinutes() : 0,
    ampm: selectedDate ? (selectedDate.getHours() >= 12 ? "PM" : "AM") : "AM",
  })

  const containerRef = useRef(null)

  // Close picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Update time input when selected date changes
  useEffect(() => {
    if (selectedDate) {
      setTimeInput({
        hours:
          selectedDate.getHours() === 0
            ? 12
            : selectedDate.getHours() > 12
              ? selectedDate.getHours() - 12
              : selectedDate.getHours(),
        minutes: selectedDate.getMinutes(),
        ampm: selectedDate.getHours() >= 12 ? "PM" : "AM",
      })
    }
  }, [selectedDate])

  // Get calendar days
  const getCalendarDays = () => {
    const year = viewDate.getFullYear()
    const month = viewDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())

    const days = []
    const currentDate = new Date(startDate)

    for (let i = 0; i < 42; i++) {
      days.push(new Date(currentDate))
      currentDate.setDate(currentDate.getDate() + 1)
    }

    return days
  }

  // Check if date is in current month
  const isCurrentMonth = (date) => {
    return date.getMonth() === viewDate.getMonth()
  }

  // Check if date is today
  const isToday = (date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  // Check if date is selected
  const isSelected = (date) => {
    return selectedDate && date.toDateString() === selectedDate.toDateString()
  }

  // Check if date is disabled
  const isDateDisabled = (date) => {
    if (minDate && date < minDate) return true
    if (maxDate && date > maxDate) return true
    return false
  }

  // Handle date selection
  const handleDateSelect = (date) => {
    if (isDateDisabled(date)) return

    const newDate = new Date(date)

    if (selectedDate && format === "datetime") {
      // Preserve time when selecting date
      newDate.setHours(selectedDate.getHours())
      newDate.setMinutes(selectedDate.getMinutes())
    } else if (format === "datetime") {
      // Set default time
      const hours =
        timeInput.ampm === "PM" && timeInput.hours !== 12
          ? timeInput.hours + 12
          : timeInput.ampm === "AM" && timeInput.hours === 12
            ? 0
            : timeInput.hours
      newDate.setHours(hours)
      newDate.setMinutes(timeInput.minutes)
    }

    setSelectedDate(newDate)

    if (format === "date") {
      setIsOpen(false)
      if (onChange) onChange(newDate)
    } else if (format === "datetime") {
      setActiveTab("time")
    }
  }

  // Handle time change
  const handleTimeChange = (field, value) => {
    const newTimeInput = { ...timeInput, [field]: value }
    setTimeInput(newTimeInput)

    if (selectedDate) {
      const newDate = new Date(selectedDate)
      let hours = newTimeInput.hours

      if (newTimeInput.ampm === "PM" && hours !== 12) {
        hours += 12
      } else if (newTimeInput.ampm === "AM" && hours === 12) {
        hours = 0
      }

      newDate.setHours(hours)
      newDate.setMinutes(newTimeInput.minutes)
      setSelectedDate(newDate)
    }
  }

  // Apply time selection
  const applyTimeSelection = () => {
    if (selectedDate) {
      setIsOpen(false)
      if (onChange) onChange(selectedDate)
    }
  }

  // Navigate months
  const navigateMonth = (direction) => {
    const newDate = new Date(viewDate)
    newDate.setMonth(newDate.getMonth() + direction)
    setViewDate(newDate)
  }

  // Navigate years
  const navigateYear = (direction) => {
    const newDate = new Date(viewDate)
    newDate.setFullYear(newDate.getFullYear() + direction)
    setViewDate(newDate)
  }

  // Format display value
  const formatDisplayValue = () => {
    if (!selectedDate) return ""

    const options = {}
    if (format === "date" || format === "datetime") {
      options.year = "numeric"
      options.month = "short"
      options.day = "numeric"
    }
    if (format === "time" || format === "datetime") {
      options.hour = "numeric"
      options.minute = "2-digit"
      options.hour12 = true
    }

    return selectedDate.toLocaleDateString("en-US", options)
  }

  // Clear selection
  const clearSelection = () => {
    setSelectedDate(null)
    if (onChange) onChange(null)
  }

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  return (
    <div ref={containerRef} className="relative">
      {/* Input Field */}
      <div
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`flex items-center justify-between px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 cursor-pointer transition-colors ${
          disabled
            ? "border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 cursor-not-allowed"
            : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500"
        }`}
      >
        <div className="flex items-center space-x-2 flex-1">
          {format === "time" ? (
            <Clock className="w-4 h-4 text-gray-400" />
          ) : (
            <Calendar className="w-4 h-4 text-gray-400" />
          )}
          <span className={`${selectedDate ? "text-gray-900 dark:text-white" : "text-gray-400"}`}>
            {selectedDate ? formatDisplayValue() : placeholder}
          </span>
        </div>
        {selectedDate && !disabled && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              clearSelection()
            }}
            className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Picker Dropdown */}
      {isOpen && !disabled && (
        <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg z-50 min-w-full">
          {/* Tabs for datetime picker */}
          {format === "datetime" && (
            <div className="flex border-b border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setActiveTab("date")}
                className={`flex-1 px-4 py-2 text-sm font-medium ${
                  activeTab === "date"
                    ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                Date
              </button>
              <button
                onClick={() => setActiveTab("time")}
                className={`flex-1 px-4 py-2 text-sm font-medium ${
                  activeTab === "time"
                    ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                Time
              </button>
            </div>
          )}

          {/* Date Picker */}
          {(format === "date" || (format === "datetime" && activeTab === "date")) && (
            <div className="p-4">
              {/* Month/Year Navigation */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => navigateYear(-1)}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => navigateMonth(-1)}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => navigateMonth(1)}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => navigateYear(1)}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Day Names */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {dayNames.map((day) => (
                  <div key={day} className="text-center text-xs font-medium text-gray-500 dark:text-gray-400 py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Days */}
              <div className="grid grid-cols-7 gap-1">
                {getCalendarDays().map((date, index) => (
                  <button
                    key={index}
                    onClick={() => handleDateSelect(date)}
                    disabled={isDateDisabled(date)}
                    className={`p-2 text-sm rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                      !isCurrentMonth(date)
                        ? "text-gray-300 dark:text-gray-600"
                        : isSelected(date)
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : isToday(date)
                            ? "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400"
                            : "text-gray-900 dark:text-white"
                    } ${isDateDisabled(date) ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    {date.getDate()}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Time Picker */}
          {(format === "time" || (format === "datetime" && activeTab === "time")) && (
            <div className="p-4">
              <div className="flex items-center justify-center space-x-4">
                {/* Hours */}
                <div className="text-center">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Hours</label>
                  <select
                    value={timeInput.hours}
                    onChange={(e) => handleTimeChange("hours", Number.parseInt(e.target.value))}
                    className="w-16 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-center"
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((hour) => (
                      <option key={hour} value={hour}>
                        {hour.toString().padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-2xl font-bold text-gray-400 mt-6">:</div>

                {/* Minutes */}
                <div className="text-center">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Minutes</label>
                  <select
                    value={timeInput.minutes}
                    onChange={(e) => handleTimeChange("minutes", Number.parseInt(e.target.value))}
                    className="w-16 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-center"
                  >
                    {Array.from({ length: 60 }, (_, i) => i).map((minute) => (
                      <option key={minute} value={minute}>
                        {minute.toString().padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                </div>

                {/* AM/PM */}
                <div className="text-center">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Period</label>
                  <select
                    value={timeInput.ampm}
                    onChange={(e) => handleTimeChange("ampm", e.target.value)}
                    className="w-16 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-center"
                  >
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </select>
                </div>
              </div>

              {/* Time Picker Actions */}
              <div className="flex justify-end space-x-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={applyTimeSelection}
                  className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default DateTimePicker
