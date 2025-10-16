"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

export default function FAQAccordion() {
  const [openItems, setOpenItems] = useState([0]) // First item open by default

  const faqs = [
    {
      question: "What is included in the free trial?",
      answer:
        "Our free trial includes full access to all features for 14 days. You can create unlimited projects, invite team members, and explore all premium features without any restrictions. No credit card is required to start your trial.",
    },
    {
      question: "Can I change my plan at any time?",
      answer:
        "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing adjustments. If you upgrade, you'll have immediate access to new features. If you downgrade, you'll retain access to premium features until your next billing cycle.",
    },
    {
      question: "How does billing work?",
      answer:
        "We bill monthly or annually based on your chosen plan. Annual plans come with a 20% discount. All payments are processed securely through Stripe. You'll receive an invoice via email for each payment, and you can view your billing history in your account dashboard.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Absolutely. We use enterprise-grade security measures including AES-256 encryption, regular security audits, and SOC 2 compliance. Your data is backed up daily and stored in secure, geographically distributed data centers. We never share your data with third parties.",
    },
    {
      question: "Do you offer customer support?",
      answer:
        "Yes! We provide email support for all plans, with priority support for Professional and Enterprise customers. Enterprise customers also get dedicated phone support and a customer success manager. Our average response time is under 2 hours during business hours.",
    },
    {
      question: "Can I integrate with other tools?",
      answer:
        "We offer integrations with over 50 popular tools including Slack, Google Workspace, Microsoft Teams, Jira, GitHub, and more. We also provide a comprehensive REST API and webhooks for custom integrations. Enterprise customers can request custom integrations.",
    },
    {
      question: "What happens if I cancel my subscription?",
      answer:
        "You can cancel your subscription at any time. You'll continue to have access to premium features until the end of your current billing period. After that, your account will be downgraded to our free plan. Your data will be preserved, but some features will be limited.",
    },
    {
      question: "Do you offer refunds?",
      answer:
        "We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied within the first 30 days, contact our support team for a full refund. Refunds are processed within 5-7 business days to your original payment method.",
    },
  ]

  const toggleItem = (index) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]))
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Frequently Asked Questions</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Find answers to common questions about our platform and services.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openItems.includes(index)

          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <span className="font-medium text-gray-900 dark:text-white pr-4">{faq.question}</span>
                <div className="flex-shrink-0">
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="px-6 pb-4">
                  <div className="pt-2 border-t border-gray-100 dark:border-gray-700">
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Contact Support */}
      <div className="mt-12 text-center">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Still have questions?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Can't find the answer you're looking for? Our support team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Contact Support
            </button>
            <button className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-6 py-3 rounded-lg font-medium border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              Schedule a Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
