import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const user = await requireAuth()

  const incident = await prisma.incident.findUnique({
    where: { id },
    include: {
      reporter: true,
      assignee: true,
      organization: true,
      comments: {
        include: {
          user: true
        }
      }
    }
  })

  if (!incident) {
    return NextResponse.json({ error: "Incident not found" }, { status: 404 })
  }

  if (incident.organizationId !== user.organizationId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  return NextResponse.json(incident)
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const user = await requireAuth()

  const body = await request.json()

  const existing = await prisma.incident.findUnique({
    where: { id }
  })

  if (!existing) {
    return NextResponse.json({ error: "Incident not found" }, { status: 404 })
  }

  if (existing.organizationId !== user.organizationId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  if (body.severity === "critical") {
    // In real app, would trigger alerts here
  }

  const incident = await prisma.incident.update({
    where: { id },
    data: {
      title: body.title,
      description: body.description,
      status: body.status,
      severity: body.severity,
      assigneeId: body.assigneeId,
      internalNotes: body.internalNotes
    },
    include: {
      reporter: true,
      assignee: true
    }
  })

  return NextResponse.json(incident)
}

