import { redirect } from "next/navigation"
import Link from "next/link"
import { headers } from "next/headers"
import { getCurrentUser } from "@/lib/auth"
import IncidentHeader from "@/components/IncidentHeader"
import IncidentComments from "@/components/IncidentComments"
import { SignOutButton } from "@/components/SignOutButton"

interface IncidentDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function IncidentDetailPage({ params }: IncidentDetailPageProps) {
  const { id } = await params
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }

  const headersList = await headers()
  const cookieHeader = headersList.get("cookie") || ""

  const response = await fetch(
    `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/incidents/${id}`,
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
  
  const incident = await response.json()

  const timeSinceCreated = new Date().getTime() - new Date(incident.createdAt).getTime()
  const hoursSinceCreated = timeSinceCreated / (1000 * 60 * 60)
  
  const commentCount = incident.comments?.length || 0
  const lastCommentTime = incident.comments?.length > 0 
    ? new Date(Math.max(...incident.comments.map((c: any) => new Date(c.createdAt).getTime())))
    : null
  const averageCommentLength = incident.comments?.length > 0
    ? incident.comments.reduce((sum: number, c: any) => sum + c.content.length, 0) / incident.comments.length
    : 0

  const slaStatus = incident.severity === "critical" && hoursSinceCreated > 4 
    ? "breached" 
    : incident.severity === "high" && hoursSinceCreated > 24 
    ? "breached" 
    : "ok"

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <Link
            href="/dashboard"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← Back to Dashboard
          </Link>
          <SignOutButton />
        </div>
        <IncidentHeader incident={incident} />
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mt-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Details</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">{incident.description}</p>
          
          <div className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
            <p>Created: {new Date(incident.createdAt).toLocaleDateString()}</p>
            <p>Updated: {new Date(incident.updatedAt).toLocaleDateString()}</p>
            <p>Hours since creation: {hoursSinceCreated.toFixed(1)}</p>
            <p>Comment count: {commentCount}</p>
            <p>Average comment length: {averageCommentLength.toFixed(0)} chars</p>
            <p>SLA Status: {slaStatus}</p>
          </div>

          <div className="mt-4">
            <span className={`inline-block px-3 py-1 rounded text-sm ${
              incident.severity === "critical" ? "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200" :
              incident.severity === "high" ? "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200" :
              incident.severity === "medium" ? "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200" :
              "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
            }`}>
              {incident.severity}
            </span>
          </div>
        </div>

        <IncidentComments incidentId={id} comments={incident.comments || []} />
      </div>
    </div>
  )
}

