"use client"

import { useState } from "react"
import { Home, Users, BarChart3, Settings, FileText, CreditCard, ChevronDown, ChevronRight, X } from "lucide-react"

export default function Sidebar({ isOpen, onClose, activeItem, onItemClick }) {
  const [expandedItems, setExpandedItems] = useState(["dashboard"])

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Home,
      children: [
        { id: "overview", label: "Overview" },
        { id: "analytics", label: "Analytics" },
        { id: "reports", label: "Reports" },
      ],
    },
    {
      id: "users",
      label: "Users",
      icon: Users,
      children: [
        { id: "all-users", label: "All Users" },
        { id: "user-roles", label: "User Roles" },
        { id: "permissions", label: "Permissions" },
      ],
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: BarChart3,
      children: [
        { id: "traffic", label: "Traffic" },
        { id: "conversions", label: "Conversions" },
        { id: "revenue", label: "Revenue" },
      ],
    },
    {
      id: "billing",
      label: "Billing",
      icon: CreditCard,
      children: [
        { id: "subscriptions", label: "Subscriptions" },
        { id: "invoices", label: "Invoices" },
        { id: "payment-methods", label: "Payment Methods" },
      ],
    },
    {
      id: "content",
      label: "Content",
      icon: FileText,
      children: [
        { id: "pages", label: "Pages" },
        { id: "blog", label: "Blog" },
        { id: "media", label: "Media" },
      ],
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      children: [
        { id: "general", label: "General" },
        { id: "security", label: "Security" },
        { id: "integrations", label: "Integrations" },
      ],
    },
  ]

  const toggleExpanded = (itemId) => {
    setExpandedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 z-20 bg-gray-600 bg-opacity-50 lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform bg-white border-r border-gray-200 dark:bg-gray-800 dark:border-gray-700 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Mobile close button */}
        <button onClick={onClose} className="absolute top-3 right-3 p-2 text-gray-400 hover:text-gray-600 lg:hidden">
          <X className="w-5 h-5" />
        </button>

        <div className="h-full px-3 pb-4 overflow-y-auto bg-white dark:bg-gray-800">
          <ul className="space-y-2 font-medium">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isExpanded = expandedItems.includes(item.id)

              return (
                <li key={item.id}>
                  <button
                    onClick={() => toggleExpanded(item.id)}
                    className="flex items-center w-full p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
                  >
                    <Icon className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" />
                    <span className="flex-1 ms-3 text-left rtl:text-right whitespace-nowrap">{item.label}</span>
                    {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  {isExpanded && (
                    <ul className="py-2 space-y-2">
                      {item.children.map((child) => (
                        <li key={child.id}>
                          <button
                            onClick={() => onItemClick(child.id)}
                            className={`flex items-center w-full p-2 text-gray-900 transition duration-75 rounded-lg pl-11 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700 ${
                              activeItem === child.id ? "bg-gray-100 dark:bg-gray-700" : ""
                            }`}
                          >
                            {child.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </aside>
    </>
  )
}
