"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

export default function Accordion({ items = [], allowMultiple = false, className = "" }) {
  const [openItems, setOpenItems] = useState(allowMultiple ? [] : [0])

  const defaultItems = [
    {
      id: 1,
      title: "What is your refund policy?",
      content:
        "We offer a 30-day money-back guarantee for all our services. If you're not satisfied with your purchase, you can request a full refund within 30 days of your initial purchase date. No questions asked.",
    },
    {
      id: 2,
      title: "How do I upgrade my plan?",
      content:
        "You can upgrade your plan at any time from your account dashboard. Simply go to the billing section, select your new plan, and the changes will take effect immediately. You'll only be charged the prorated difference.",
    },
    {
      id: 3,
      title: "Is there a free trial available?",
      content:
        "Yes! We offer a 14-day free trial for all new users. No credit card required. You'll have access to all premium features during the trial period. After the trial ends, you can choose to upgrade to a paid plan or continue with our free tier.",
    },
    {
      id: 4,
      title: "How secure is my data?",
      content:
        "We take data security very seriously. All data is encrypted in transit and at rest using industry-standard AES-256 encryption. We're SOC 2 compliant and undergo regular security audits. Your data is backed up daily and stored in secure, geographically distributed data centers.",
    },
    {
      id: 5,
      title: "Can I cancel my subscription anytime?",
      content:
        "You can cancel your subscription at any time from your account settings. There are no cancellation fees or penalties. You'll continue to have access to premium features until the end of your current billing period.",
    },
  ]

  const accordionItems = items.length > 0 ? items : defaultItems

  const toggleItem = (index) => {
    if (allowMultiple) {
      setOpenItems((prev) => (prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]))
    } else {
      setOpenItems((prev) => (prev.includes(index) ? [] : [index]))
    }
  }

  return (
    <div className={`w-full max-w-4xl mx-auto space-y-2 ${className}`}>
      {accordionItems.map((item, index) => {
        const isOpen = openItems.includes(index)

        return (
          <div
            key={item.id || index}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm overflow-hidden"
          >
            <button
              onClick={() => toggleItem(index)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
            >
              <span className="font-medium text-gray-900 dark:text-white pr-4">{item.title}</span>
              <div className="flex-shrink-0 transition-transform duration-200">
                {isOpen ? (
                  <ChevronUp className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                )}
              </div>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="px-6 pb-4 border-t border-gray-100 dark:border-gray-700">
                <div className="pt-4 text-gray-600 dark:text-gray-400 leading-relaxed">{item.content}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
