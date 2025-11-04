"use client"

interface UserNameProps {
  name: string
}

export default function UserName({ name }: UserNameProps) {
  return <span className="font-medium">{name}</span>
}

