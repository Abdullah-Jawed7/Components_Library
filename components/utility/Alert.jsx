"use client"

import { useState } from "react"
import { CheckCircle, XCircle, AlertTriangle, Info, X } from "lucide-react"

export default function Alert() {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: "success",
      title: "Success!",
      message: "Your changes have been saved successfully.",
      dismissible: true,
    },
    {
      id: 2,
      type: "error",
      title: "Error",
      message: "There was a problem processing your request. Please try again.",
      dismissible: true,
    },
    {
      id: 3,
      type: "warning",
      title: "Warning",
      message: "Your subscription will expire in 3 days. Please renew to continue using our services.",
      dismissible: true,
    },
    {
      id: 4,
      type: "info",
      title: "Information",
      message: "We've updated our privacy policy. Please review the changes.",
      dismissible: false,
    },
  ])

  const dismissAlert = (id) => {
    setAlerts(alerts.filter((alert) => alert.id !== id))
  }

  const AlertComponent = ({ alert, onDismiss }) => {
    const icons = {
      success: CheckCircle,
      error: XCircle,
      warning: AlertTriangle,
      info: Info,
    }

    const colors = {
      success: {
        bg: "bg-green-50 dark:bg-green-900/20",
        border: "border-green-200 dark:border-green-800",
        text: "text-green-800 dark:text-green-200",
        icon: "text-green-400",
      },
      error: {
        bg: "bg-red-50 dark:bg-red-900/20",
        border: "border-red-200 dark:border-red-800",
        text: "text-red-800 dark:text-red-200",
        icon: "text-red-400",
      },
      warning: {
        bg: "bg-yellow-50 dark:bg-yellow-900/20",
        border: "border-yellow-200 dark:border-yellow-800",
        text: "text-yellow-800 dark:text-yellow-200",
        icon: "text-yellow-400",
      },
      info: {
        bg: "bg-blue-50 dark:bg-blue-900/20",
        border: "border-blue-200 dark:border-blue-800",
        text: "text-blue-800 dark:text-blue-200",
        icon: "text-blue-400",
      },
    }

    const Icon = icons[alert.type]
    const colorScheme = colors[alert.type]

    return (
      <div className={`rounded-lg border p-4 ${colorScheme.bg} ${colorScheme.border}`}>
        <div className="flex">
          <div className="flex-shrink-0">
            <Icon className={`h-5 w-5 ${colorScheme.icon}`} />
          </div>
          <div className="ml-3 flex-1">
            <h3 className={`text-sm font-medium ${colorScheme.text}`}>{alert.title}</h3>
            <div className={`mt-2 text-sm ${colorScheme.text}`}>
              <p>{alert.message}</p>
            </div>
          </div>
          {alert.dismissible && (
            <div className="ml-auto pl-3">
              <div className="-mx-1.5 -my-1.5">
                <button
                  onClick={() => onDismiss(alert.id)}
                  className={`inline-flex rounded-md p-1.5 ${colorScheme.text} hover:bg-opacity-20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-green-50 focus:ring-green-600`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  const InlineAlert = ({ type, message, className = "" }) => {
    const colors = {
      success:
        "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
      error: "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800",
      warning:
        "text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800",
      info: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800",
    }

    return <div className={`border rounded-md p-3 text-sm ${colors[type]} ${className}`}>{message}</div>
  }

  const BannerAlert = ({ type, message, action, onAction }) => {
    const colors = {
      success: "bg-green-600 text-white",
      error: "bg-red-600 text-white",
      warning: "bg-yellow-600 text-white",
      info: "bg-blue-600 text-white",
    }

    return (
      <div className={`${colors[type]} px-4 py-3`}>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">{message}</p>
          {action && (
            <button onClick={onAction} className="text-sm underline hover:no-underline ml-4 flex-shrink-0">
              {action}
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Standard Alerts */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Standard Alerts</h3>
        <div className="space-y-4">
          {alerts.map((alert) => (
            <AlertComponent key={alert.id} alert={alert} onDismiss={dismissAlert} />
          ))}
        </div>
      </div>

      {/* Inline Alerts */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Inline Alerts</h3>
        <div className="space-y-3">
          <InlineAlert type="success" message="Form submitted successfully!" />
          <InlineAlert type="error" message="Please fix the errors below." />
          <InlineAlert type="warning" message="This action cannot be undone." />
          <InlineAlert type="info" message="New features are available in the latest update." />
        </div>
      </div>

      {/* Banner Alerts */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Banner Alerts</h3>
        <div className="space-y-2">
          <BannerAlert
            type="success"
            message="Your account has been verified successfully!"
            action="View Profile"
            onAction={() => console.log("View Profile clicked")}
          />
          <BannerAlert
            type="warning"
            message="Your trial expires in 3 days."
            action="Upgrade Now"
            onAction={() => console.log("Upgrade clicked")}
          />
          <BannerAlert
            type="info"
            message="We've updated our terms of service."
            action="Learn More"
            onAction={() => console.log("Learn More clicked")}
          />
        </div>
      </div>

      {/* Alert with Actions */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Alerts with Actions</h3>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-5 w-5 text-yellow-400" />
            </div>
            <div className="ml-3 flex-1">
              <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">Attention needed</h3>
              <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
                <p>
                  Your payment method will expire soon. Update your payment information to avoid service interruption.
                </p>
              </div>
              <div className="mt-4">
                <div className="flex space-x-3">
                  <button className="bg-yellow-600 hover:bg-yellow-700 text-white text-sm px-3 py-2 rounded-md font-medium transition-colors">
                    Update Payment
                  </button>
                  <button className="bg-transparent hover:bg-yellow-100 dark:hover:bg-yellow-800 text-yellow-800 dark:text-yellow-200 text-sm px-3 py-2 rounded-md font-medium transition-colors">
                    Remind Later
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Alert */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Floating Alert</h3>
        <div className="relative">
          <div className="fixed bottom-4 right-4 max-w-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-4 z-50">
            <div className="flex">
              <div className="flex-shrink-0">
                <Info className="h-5 w-5 text-blue-400" />
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">New message received</p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">You have a new message from John Doe.</p>
              </div>
              <div className="ml-4 flex-shrink-0">
                <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
