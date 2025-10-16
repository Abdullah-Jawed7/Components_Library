"use client"

import { useState } from "react"
import { User, Camera, Edit } from "lucide-react"

export default function Avatar() {
  const [selectedAvatar, setSelectedAvatar] = useState(null)

  const BasicAvatar = ({ src, alt, size = "md", fallback }) => {
    const [imageError, setImageError] = useState(false)

    const sizes = {
      xs: "w-6 h-6 text-xs",
      sm: "w-8 h-8 text-sm",
      md: "w-10 h-10 text-base",
      lg: "w-12 h-12 text-lg",
      xl: "w-16 h-16 text-xl",
      "2xl": "w-20 h-20 text-2xl",
      "3xl": "w-24 h-24 text-3xl",
    }

    const getInitials = (name) => {
      if (!name) return "?"
      return name
        .split(" ")
        .map((word) => word.charAt(0))
        .join("")
        .toUpperCase()
        .slice(0, 2)
    }

    if (src && !imageError) {
      return (
        <img
          src={src || "/placeholder.svg"}
          alt={alt || "Avatar"}
          className={`${sizes[size]} rounded-full object-cover`}
          onError={() => setImageError(true)}
        />
      )
    }

    return (
      <div
        className={`${sizes[size]} rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center font-medium text-gray-700 dark:text-gray-300`}
      >
        {fallback ? getInitials(fallback) : <User className="w-1/2 h-1/2" />}
      </div>
    )
  }

  const AvatarGroup = ({ avatars, max = 3, size = "md" }) => {
    const visibleAvatars = avatars.slice(0, max)
    const remainingCount = avatars.length - max

    const sizes = {
      xs: "w-6 h-6 text-xs -ml-1",
      sm: "w-8 h-8 text-sm -ml-1.5",
      md: "w-10 h-10 text-base -ml-2",
      lg: "w-12 h-12 text-lg -ml-2.5",
      xl: "w-16 h-16 text-xl -ml-3",
    }

    return (
      <div className="flex items-center">
        {visibleAvatars.map((avatar, index) => (
          <div
            key={index}
            className={`${index > 0 ? sizes[size].split(" ").slice(-1)[0] : ""} border-2 border-white dark:border-gray-800 rounded-full`}
            style={{ zIndex: visibleAvatars.length - index }}
          >
            <BasicAvatar src={avatar.src} alt={avatar.alt} size={size} fallback={avatar.fallback} />
          </div>
        ))}
        {remainingCount > 0 && (
          <div
            className={`${sizes[size]} border-2 border-white dark:border-gray-800 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center font-medium text-gray-600 dark:text-gray-400`}
            style={{ zIndex: 0 }}
          >
            +{remainingCount}
          </div>
        )}
      </div>
    )
  }

  const StatusAvatar = ({ src, alt, size = "md", fallback, status = "offline", showStatus = true }) => {
    const statusColors = {
      online: "bg-green-500",
      offline: "bg-gray-400",
      away: "bg-yellow-500",
      busy: "bg-red-500",
    }

    const statusSizes = {
      xs: "w-1.5 h-1.5",
      sm: "w-2 h-2",
      md: "w-2.5 h-2.5",
      lg: "w-3 h-3",
      xl: "w-3.5 h-3.5",
      "2xl": "w-4 h-4",
      "3xl": "w-5 h-5",
    }

    return (
      <div className="relative inline-block">
        <BasicAvatar src={src} alt={alt} size={size} fallback={fallback} />
        {showStatus && (
          <div
            className={`absolute bottom-0 right-0 ${statusSizes[size]} ${statusColors[status]} border-2 border-white dark:border-gray-800 rounded-full`}
          />
        )}
      </div>
    )
  }

  const EditableAvatar = ({ src, alt, size = "md", fallback, onEdit }) => {
    const [isHovered, setIsHovered] = useState(false)

    return (
      <div
        className="relative inline-block cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onEdit}
      >
        <BasicAvatar src={src} alt={alt} size={size} fallback={fallback} />
        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
            <Camera className="w-1/3 h-1/3 text-white" />
          </div>
        )}
      </div>
    )
  }

  const AvatarWithBadge = ({ src, alt, size = "md", fallback, badge, badgePosition = "top-right" }) => {
    const badgePositions = {
      "top-right": "top-0 right-0",
      "top-left": "top-0 left-0",
      "bottom-right": "bottom-0 right-0",
      "bottom-left": "bottom-0 left-0",
    }

    return (
      <div className="relative inline-block">
        <BasicAvatar src={src} alt={alt} size={size} fallback={fallback} />
        {badge && (
          <div className={`absolute ${badgePositions[badgePosition]} transform translate-x-1/2 -translate-y-1/2`}>
            {badge}
          </div>
        )}
      </div>
    )
  }

  const avatarData = [
    { src: "/placeholder.svg?height=40&width=40", alt: "John Doe", fallback: "John Doe" },
    { src: "/placeholder.svg?height=40&width=40", alt: "Jane Smith", fallback: "Jane Smith" },
    { src: "/placeholder.svg?height=40&width=40", alt: "Mike Johnson", fallback: "Mike Johnson" },
    { src: "/placeholder.svg?height=40&width=40", alt: "Sarah Wilson", fallback: "Sarah Wilson" },
    { src: "/placeholder.svg?height=40&width=40", alt: "Tom Brown", fallback: "Tom Brown" },
    { src: "/placeholder.svg?height=40&width=40", alt: "Lisa Davis", fallback: "Lisa Davis" },
  ]

  return (
    <div className="space-y-12">
      {/* Basic Avatars */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Basic Avatars</h3>
        <div className="flex flex-wrap items-center gap-4">
          <BasicAvatar src="/placeholder.svg?height=40&width=40" alt="User" />
          <BasicAvatar fallback="John Doe" />
          <BasicAvatar />
        </div>
      </div>

      {/* Avatar Sizes */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Avatar Sizes</h3>
        <div className="flex flex-wrap items-center gap-4">
          <BasicAvatar src="/placeholder.svg?height=24&width=24" size="xs" alt="Extra Small" />
          <BasicAvatar src="/placeholder.svg?height=32&width=32" size="sm" alt="Small" />
          <BasicAvatar src="/placeholder.svg?height=40&width=40" size="md" alt="Medium" />
          <BasicAvatar src="/placeholder.svg?height=48&width=48" size="lg" alt="Large" />
          <BasicAvatar src="/placeholder.svg?height=64&width=64" size="xl" alt="Extra Large" />
          <BasicAvatar src="/placeholder.svg?height=80&width=80" size="2xl" alt="2X Large" />
          <BasicAvatar src="/placeholder.svg?height=96&width=96" size="3xl" alt="3X Large" />
        </div>
      </div>

      {/* Avatar with Status */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Avatar with Status</h3>
        <div className="flex flex-wrap items-center gap-6">
          <div className="text-center">
            <StatusAvatar src="/placeholder.svg?height=48&width=48" size="lg" status="online" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Online</p>
          </div>
          <div className="text-center">
            <StatusAvatar src="/placeholder.svg?height=48&width=48" size="lg" status="away" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Away</p>
          </div>
          <div className="text-center">
            <StatusAvatar src="/placeholder.svg?height=48&width=48" size="lg" status="busy" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Busy</p>
          </div>
          <div className="text-center">
            <StatusAvatar src="/placeholder.svg?height=48&width=48" size="lg" status="offline" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Offline</p>
          </div>
        </div>
      </div>

      {/* Avatar Groups */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Avatar Groups</h3>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Small group (3 members)</p>
            <AvatarGroup avatars={avatarData.slice(0, 3)} size="md" />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Large group (6+ members)</p>
            <AvatarGroup avatars={avatarData} max={4} size="md" />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Different sizes</p>
            <div className="flex items-center gap-6">
              <AvatarGroup avatars={avatarData.slice(0, 3)} size="sm" />
              <AvatarGroup avatars={avatarData.slice(0, 4)} size="md" />
              <AvatarGroup avatars={avatarData.slice(0, 3)} size="lg" />
            </div>
          </div>
        </div>
      </div>

      {/* Editable Avatar */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Editable Avatar</h3>
        <div className="flex items-center gap-6">
          <EditableAvatar
            src="/placeholder.svg?height=64&width=64"
            size="xl"
            onEdit={() => console.log("Edit avatar clicked")}
          />
          <EditableAvatar fallback="John Doe" size="xl" onEdit={() => console.log("Edit avatar clicked")} />
        </div>
      </div>

      {/* Avatar with Badge */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Avatar with Badge</h3>
        <div className="flex flex-wrap items-center gap-6">
          <AvatarWithBadge
            src="/placeholder.svg?height=48&width=48"
            size="lg"
            badge={
              <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
                3
              </span>
            }
            badgePosition="top-right"
          />
          <AvatarWithBadge
            src="/placeholder.svg?height=48&width=48"
            size="lg"
            badge={
              <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-bold leading-none text-white bg-blue-600 rounded-full">
                ✓
              </span>
            }
            badgePosition="bottom-right"
          />
          <AvatarWithBadge
            fallback="Admin"
            size="lg"
            badge={
              <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold leading-none text-white bg-green-600 rounded-full">
                A
              </span>
            }
            badgePosition="top-left"
          />
        </div>
      </div>

      {/* Avatar in Context */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Avatar in Context</h3>
        <div className="space-y-6">
          {/* User Profile Card */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <div className="flex items-center gap-4">
              <StatusAvatar src="/placeholder.svg?height=64&width=64" size="xl" status="online" alt="John Doe" />
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">John Doe</h4>
                <p className="text-gray-600 dark:text-gray-400">Senior Developer</p>
                <p className="text-sm text-gray-500 dark:text-gray-500">john.doe@example.com</p>
              </div>
              <div className="ml-auto">
                <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                  <Edit className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Comment Thread */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Comments</h4>
            <div className="space-y-4">
              {[
                { name: "Alice Johnson", time: "2 hours ago", comment: "Great work on the new feature!" },
                { name: "Bob Smith", time: "4 hours ago", comment: "I found a small bug in the login form." },
                { name: "Carol Davis", time: "1 day ago", comment: "The design looks amazing!" },
              ].map((comment, index) => (
                <div key={index} className="flex gap-3">
                  <BasicAvatar fallback={comment.name} size="sm" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900 dark:text-white">{comment.name}</span>
                      <span className="text-sm text-gray-500 dark:text-gray-500">{comment.time}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">{comment.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team Members */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900 dark:text-white">Team Members</h4>
              <AvatarGroup avatars={avatarData} max={3} size="sm" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {avatarData.slice(0, 4).map((member, index) => (
                <div key={index} className="flex items-center gap-3">
                  <StatusAvatar
                    src={member.src}
                    fallback={member.fallback}
                    size="md"
                    status={index % 2 === 0 ? "online" : "offline"}
                  />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{member.fallback}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">{index % 2 === 0 ? "Online" : "Offline"}</p>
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
