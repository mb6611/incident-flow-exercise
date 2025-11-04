import { redirect } from "next/navigation"
import Link from "next/link"
import { requireAuth } from "@/lib/auth"
import { getIncidentsByOrganization } from "@/lib/services/incidentService"
import IncidentList from "@/components/IncidentList"
import { SignOutButton } from "@/components/SignOutButton"

export default async function DashboardPage() {
  const user = await requireAuth()

  const incidents = await getIncidentsByOrganization(user.organizationId)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Incidents</h1>
          <div className="flex gap-4 items-center">
            <Link
              href="/incidents/new"
              className="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded hover:bg-blue-700 dark:hover:bg-blue-800"
            >
              Create Incident
            </Link>
            <SignOutButton />
          </div>
        </div>
        <IncidentList incidents={incidents} organizationId={user.organizationId} />
      </div>
    </div>
  )
}