"use client"

import UserName from "./UserName"

interface UserBadgeProps {
  user: any
  label: string
}

export default function UserBadge({ user, label }: UserBadgeProps) {
  if (!user) return <div>{label}: Loading...</div>
  
  return (
    <div className="text-sm">
      <span className="text-gray-500 dark:text-gray-400">{label}: </span>
      <UserName name={user.name} />
    </div>
  )
}

