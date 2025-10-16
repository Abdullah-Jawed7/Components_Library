"use client"

export default function Badge() {
  const BasicBadge = ({ children, variant = "default", size = "md" }) => {
    const variants = {
      default: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300",
      primary: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
      success: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
      warning: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
      danger: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
      info: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300",
      purple: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    }

    const sizes = {
      sm: "px-2 py-0.5 text-xs",
      md: "px-2.5 py-0.5 text-sm",
      lg: "px-3 py-1 text-base",
    }

    return (
      <span className={`inline-flex items-center font-medium rounded-full ${variants[variant]} ${sizes[size]}`}>
        {children}
      </span>
    )
  }

  const DotBadge = ({ children, variant = "default", size = "md" }) => {
    const variants = {
      default: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300",
      primary: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
      success: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
      warning: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
      danger: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    }

    const dotColors = {
      default: "bg-gray-500",
      primary: "bg-blue-500",
      success: "bg-green-500",
      warning: "bg-yellow-500",
      danger: "bg-red-500",
    }

    const sizes = {
      sm: "px-2 py-0.5 text-xs",
      md: "px-2.5 py-0.5 text-sm",
      lg: "px-3 py-1 text-base",
    }

    return (
      <span className={`inline-flex items-center font-medium rounded-full ${variants[variant]} ${sizes[size]}`}>
        <div className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dotColors[variant]}`} />
        {children}
      </span>
    )
  }

  const NotificationBadge = ({ count, max = 99, variant = "danger" }) => {
    const displayCount = count > max ? `${max}+` : count.toString()

    const variants = {
      primary: "bg-blue-600 text-white",
      success: "bg-green-600 text-white",
      warning: "bg-yellow-600 text-white",
      danger: "bg-red-600 text-white",
    }

    return (
      <span
        className={`inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none rounded-full ${variants[variant]} min-w-[1.25rem] h-5`}
      >
        {displayCount}
      </span>
    )
  }

  const StatusBadge = ({ status, size = "md" }) => {
    const statusConfig = {
      online: { color: "success", text: "Online", dot: true },
      offline: { color: "default", text: "Offline", dot: true },
      away: { color: "warning", text: "Away", dot: true },
      busy: { color: "danger", text: "Busy", dot: true },
      active: { color: "success", text: "Active", dot: false },
      inactive: { color: "default", text: "Inactive", dot: false },
      pending: { color: "warning", text: "Pending", dot: false },
      approved: { color: "success", text: "Approved", dot: false },
      rejected: { color: "danger", text: "Rejected", dot: false },
      draft: { color: "default", text: "Draft", dot: false },
      published: { color: "primary", text: "Published", dot: false },
    }

    const config = statusConfig[status] || statusConfig.offline

    return config.dot ? (
      <DotBadge variant={config.color} size={size}>
        {config.text}
      </DotBadge>
    ) : (
      <BasicBadge variant={config.color} size={size}>
        {config.text}
      </BasicBadge>
    )
  }

  const InteractiveBadge = ({ children, variant = "default", size = "md", removable = false, onRemove }) => {
    const variants = {
      default: "bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600",
      primary: "bg-blue-100 text-blue-800 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:hover:bg-blue-800",
      success:
        "bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900 dark:text-green-300 dark:hover:bg-green-800",
      warning:
        "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 dark:bg-yellow-900 dark:text-yellow-300 dark:hover:bg-yellow-800",
      danger: "bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900 dark:text-red-300 dark:hover:bg-red-800",
    }

    const sizes = {
      sm: "px-2 py-0.5 text-xs",
      md: "px-2.5 py-0.5 text-sm",
      lg: "px-3 py-1 text-base",
    }

    return (
      <span
        className={`inline-flex items-center font-medium rounded-full transition-colors cursor-pointer ${variants[variant]} ${sizes[size]}`}
      >
        {children}
        {removable && (
          <button
            onClick={onRemove}
            className="ml-1 inline-flex items-center justify-center w-4 h-4 text-current hover:bg-black hover:bg-opacity-10 rounded-full transition-colors"
          >
            ×
          </button>
        )}
      </span>
    )
  }

  return (
    <div className="space-y-12">
      {/* Basic Badges */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Basic Badges</h3>
        <div className="flex flex-wrap gap-3">
          <BasicBadge variant="default">Default</BasicBadge>
          <BasicBadge variant="primary">Primary</BasicBadge>
          <BasicBadge variant="success">Success</BasicBadge>
          <BasicBadge variant="warning">Warning</BasicBadge>
          <BasicBadge variant="danger">Danger</BasicBadge>
          <BasicBadge variant="info">Info</BasicBadge>
          <BasicBadge variant="purple">Purple</BasicBadge>
        </div>
      </div>

      {/* Badge Sizes */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Badge Sizes</h3>
        <div className="flex flex-wrap items-center gap-3">
          <BasicBadge variant="primary" size="sm">
            Small
          </BasicBadge>
          <BasicBadge variant="primary" size="md">
            Medium
          </BasicBadge>
          <BasicBadge variant="primary" size="lg">
            Large
          </BasicBadge>
        </div>
      </div>

      {/* Dot Badges */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Dot Badges</h3>
        <div className="flex flex-wrap gap-3">
          <DotBadge variant="default">Offline</DotBadge>
          <DotBadge variant="success">Online</DotBadge>
          <DotBadge variant="warning">Away</DotBadge>
          <DotBadge variant="danger">Busy</DotBadge>
          <DotBadge variant="primary">Active</DotBadge>
        </div>
      </div>

      {/* Notification Badges */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Notification Badges</h3>
        <div className="flex flex-wrap items-center gap-6">
          <div className="relative">
            <button className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M9 11h.01M9 8h.01"
                />
              </svg>
            </button>
            <div className="absolute -top-1 -right-1">
              <NotificationBadge count={3} />
            </div>
          </div>

          <div className="relative">
            <button className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </button>
            <div className="absolute -top-1 -right-1">
              <NotificationBadge count={12} variant="primary" />
            </div>
          </div>

          <div className="relative">
            <button className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </button>
            <div className="absolute -top-1 -right-1">
              <NotificationBadge count={150} max={99} variant="warning" />
            </div>
          </div>
        </div>
      </div>

      {/* Status Badges */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Status Badges</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900 dark:text-white">User Status</h4>
            <div className="space-y-2">
              <StatusBadge status="online" />
              <StatusBadge status="offline" />
              <StatusBadge status="away" />
              <StatusBadge status="busy" />
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900 dark:text-white">Account Status</h4>
            <div className="space-y-2">
              <StatusBadge status="active" />
              <StatusBadge status="inactive" />
              <StatusBadge status="pending" />
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900 dark:text-white">Approval Status</h4>
            <div className="space-y-2">
              <StatusBadge status="approved" />
              <StatusBadge status="rejected" />
              <StatusBadge status="pending" />
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900 dark:text-white">Content Status</h4>
            <div className="space-y-2">
              <StatusBadge status="published" />
              <StatusBadge status="draft" />
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Badges */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Interactive Badges</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">Tags (Removable)</h4>
            <div className="flex flex-wrap gap-2">
              <InteractiveBadge variant="primary" removable onRemove={() => console.log("Remove React")}>
                React
              </InteractiveBadge>
              <InteractiveBadge variant="success" removable onRemove={() => console.log("Remove JavaScript")}>
                JavaScript
              </InteractiveBadge>
              <InteractiveBadge variant="warning" removable onRemove={() => console.log("Remove CSS")}>
                CSS
              </InteractiveBadge>
              <InteractiveBadge variant="danger" removable onRemove={() => console.log("Remove HTML")}>
                HTML
              </InteractiveBadge>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">Categories (Clickable)</h4>
            <div className="flex flex-wrap gap-2">
              <InteractiveBadge variant="primary">Frontend</InteractiveBadge>
              <InteractiveBadge variant="success">Backend</InteractiveBadge>
              <InteractiveBadge variant="warning">DevOps</InteractiveBadge>
              <InteractiveBadge variant="danger">Database</InteractiveBadge>
            </div>
          </div>
        </div>
      </div>

      {/* Badge in Context */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Badges in Context</h3>
        <div className="space-y-4">
          {/* User List */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Team Members</h4>
            <div className="space-y-3">
              {[
                { name: "John Doe", role: "Admin", status: "online" },
                { name: "Jane Smith", role: "Editor", status: "away" },
                { name: "Mike Johnson", role: "Viewer", status: "offline" },
              ].map((user, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src="/placeholder.svg?height=32&width=32" alt={user.name} className="w-8 h-8 rounded-full" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{user.role}</p>
                    </div>
                  </div>
                  <StatusBadge status={user.status} size="sm" />
                </div>
              ))}
            </div>
          </div>

          {/* Product List */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Products</h4>
            <div className="space-y-3">
              {[
                { name: "Wireless Headphones", price: "$99.99", stock: "In Stock", category: "Electronics" },
                { name: "Cotton T-Shirt", price: "$29.99", stock: "Low Stock", category: "Clothing" },
                { name: "Coffee Mug", price: "$14.99", stock: "Out of Stock", category: "Home" },
              ].map((product, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{product.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <BasicBadge variant="default" size="sm">
                      {product.category}
                    </BasicBadge>
                    <StatusBadge
                      status={
                        product.stock === "In Stock" ? "active" : product.stock === "Low Stock" ? "pending" : "inactive"
                      }
                      size="sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
