import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Eye } from "lucide-react"

export default function StatsCards() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      change: "+20.1%",
      changeType: "increase",
      icon: DollarSign,
      description: "from last month",
    },
    {
      title: "Active Users",
      value: "2,350",
      change: "+180.1%",
      changeType: "increase",
      icon: Users,
      description: "from last month",
    },
    {
      title: "Sales",
      value: "12,234",
      change: "+19%",
      changeType: "increase",
      icon: ShoppingCart,
      description: "from last month",
    },
    {
      title: "Page Views",
      value: "573,291",
      change: "-4.3%",
      changeType: "decrease",
      icon: Eye,
      description: "from last month",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Icon className="h-8 w-8 text-gray-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 truncate">{stat.title}</p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center">
              <div
                className={`flex items-center text-sm ${
                  stat.changeType === "increase"
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {stat.changeType === "increase" ? (
                  <TrendingUp className="h-4 w-4 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 mr-1" />
                )}
                <span className="font-medium">{stat.change}</span>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">{stat.description}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
