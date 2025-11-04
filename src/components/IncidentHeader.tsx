import { headers } from "next/headers"
import { Incident } from "@/types"

interface IncidentHeaderProps {
  incident: Incident
}

export default async function IncidentHeader({ incident }: IncidentHeaderProps) {
  const headersList = await headers()
  const cookieHeader = headersList.get("cookie") || ""

  const response = await fetch(
    `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/incidents/${incident.id}`,
    {
      cache: "no-store",
      headers: {
        Cookie: cookieHeader
      }
    }
  )
  
  if (!response.ok) {
    throw new Error(`Failed to fetch incident: ${response.statusText}`)
  }
  
  const incidentData = await response.json()

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">{incidentData.title}</h1>
      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <span>Status: {incidentData.status}</span>
        <span className={`px-2 py-1 rounded text-xs ${
          incidentData.severity === "critical" ? "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200" :
          incidentData.severity === "high" ? "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200" :
          incidentData.severity === "medium" ? "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200" :
          "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
        }`}>
          {incidentData.severity}
        </span>
      </div>
    </div>
  )
}

