"use client"

import { useEffect, useState } from "react"
import { Incident } from "@/types"
import UserBadge from "./UserBadge"

interface CardHeaderProps {
  reporter: any
  assignee: any
  incident: Incident
  organizationId: string
}

export default function CardHeader({ reporter, assignee, incident, organizationId }: CardHeaderProps) {
  const [reporterData, setReporterData] = useState(reporter)
  const [assigneeData, setAssigneeData] = useState(assignee)

  useEffect(() => {
    fetch(`/api/users/${incident.reporterId}`).then(res => res.json()).then(setReporterData)
    if (incident.assigneeId) {
      fetch(`/api/users/${incident.assigneeId}`).then(res => res.json()).then(setAssigneeData)
    }
  }, [incident.reporterId, incident.assigneeId])

  return (
    <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-4">
      <div className="flex gap-4">
        <UserBadge user={reporterData} label="Reporter" />
        {assigneeData && <UserBadge user={assigneeData} label="Assignee" />}
      </div>
      <span className={`px-2 py-1 rounded text-sm ${
        incident.severity === "critical" ? "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200" :
        incident.severity === "high" ? "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200" :
        incident.severity === "medium" ? "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200" :
        "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
      }`}>
        {incident.severity}
      </span>
    </div>
  )
}

