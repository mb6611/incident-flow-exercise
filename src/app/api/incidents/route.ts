import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import {
  getIncidentsByOrganization,
  createIncident
} from "@/lib/services/incidentService"

export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth()

    const incidents = await getIncidentsByOrganization(user.organizationId)

    return NextResponse.json(incidents)
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch incidents" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth()

    const body = await request.json()

    const incidentData: any = {
      title: body.title,
      description: body.description,
      status: body.status || "open",
      severity: body.severity || "medium",
      organizationId: user.organizationId,
      reporterId: user.id
    }

    if (body.assigneeId) {
      incidentData.assigneeId = body.assigneeId
    }

    if (body.internalNotes) {
      incidentData.internalNotes = body.internalNotes
    }

    const incident = await createIncident(incidentData)

    return NextResponse.json(incident, { status: 201 })
  } catch (error) {
    console.error("Error creating incident:", error)
    return NextResponse.json(
      { message: "Failed to create incident" },
      { status: 500 }
    )
  }
}

