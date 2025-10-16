import { Check, X, Star } from "lucide-react"

export default function PricingTable() {
  const plans = [
    {
      name: "Starter",
      price: "$9",
      period: "/month",
      description: "Perfect for individuals and small projects",
      features: [
        { name: "Up to 5 projects", included: true },
        { name: "10GB storage", included: true },
        { name: "Basic support", included: true },
        { name: "API access", included: false },
        { name: "Advanced analytics", included: false },
        { name: "Custom integrations", included: false },
      ],
      popular: false,
      buttonText: "Get Started",
      buttonStyle: "bg-white text-gray-900 border border-gray-300 hover:bg-gray-50",
    },
    {
      name: "Professional",
      price: "$29",
      period: "/month",
      description: "Ideal for growing teams and businesses",
      features: [
        { name: "Up to 25 projects", included: true },
        { name: "100GB storage", included: true },
        { name: "Priority support", included: true },
        { name: "API access", included: true },
        { name: "Advanced analytics", included: true },
        { name: "Custom integrations", included: false },
      ],
      popular: true,
      buttonText: "Start Free Trial",
      buttonStyle: "bg-blue-600 text-white hover:bg-blue-700",
    },
    {
      name: "Enterprise",
      price: "$99",
      period: "/month",
      description: "For large organizations with advanced needs",
      features: [
        { name: "Unlimited projects", included: true },
        { name: "1TB storage", included: true },
        { name: "24/7 dedicated support", included: true },
        { name: "Full API access", included: true },
        { name: "Advanced analytics", included: true },
        { name: "Custom integrations", included: true },
      ],
      popular: false,
      buttonText: "Contact Sales",
      buttonStyle: "bg-white text-gray-900 border border-gray-300 hover:bg-gray-50",
    },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Choose Your Plan</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Select the perfect plan for your needs. All plans include our core features with varying limits and support
          levels.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative bg-white dark:bg-gray-800 rounded-2xl shadow-sm border transition-all duration-200 hover:shadow-lg ${
              plan.popular
                ? "border-blue-500 ring-2 ring-blue-500 ring-opacity-50 scale-105"
                : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <Star className="h-4 w-4" />
                  Most Popular
                </div>
              </div>
            )}

            <div className="p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold text-gray-900 dark:text-white">{plan.price}</span>
                  <span className="text-xl text-gray-500 dark:text-gray-400 ml-1">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <div
                      className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                        feature.included ? "bg-green-100 dark:bg-green-900" : "bg-gray-100 dark:bg-gray-700"
                      }`}
                    >
                      {feature.included ? (
                        <Check className="w-3 h-3 text-green-600 dark:text-green-400" />
                      ) : (
                        <X className="w-3 h-3 text-gray-400" />
                      )}
                    </div>
                    <span
                      className={`ml-3 text-sm ${
                        feature.included ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${plan.buttonStyle}`}
              >
                {plan.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          All plans include a 14-day free trial. No credit card required.
        </p>
        <div className="flex items-center justify-center gap-8 text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-green-500" />
            <span>Cancel anytime</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-green-500" />
            <span>24/7 support</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-green-500" />
            <span>Money-back guarantee</span>
          </div>
        </div>
      </div>
    </div>
  )
}
