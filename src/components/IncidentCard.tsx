"use client"

import Link from "next/link"
import { Incident } from "@/types"
import CardHeader from "./CardHeader"

interface IncidentCardProps {
  incident: Incident
  organizationId: string
}

export default function IncidentCard({ incident, organizationId }: IncidentCardProps) {
  return (
    <Link href={`/incidents/${incident.id}`} className="block">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow cursor-pointer">
        <CardHeader
          reporter={incident.reporter}
          assignee={incident.assignee}
          incident={incident}
          organizationId={organizationId}
        />
        <div className="mt-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{incident.title}</h3>
          <p className="text-gray-600 dark:text-gray-400 mt-2">{incident.description}</p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            Created: {new Date(incident.createdAt).toLocaleDateString()}
          </p>
          <span className={`inline-block px-2 py-1 rounded text-sm mt-2 ${
            incident.severity === "critical" ? "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200" :
            incident.severity === "high" ? "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200" :
            incident.severity === "medium" ? "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200" :
            "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
          }`}>
            {incident.severity}
          </span>
        </div>
      </div>
    </Link>
  )
}

