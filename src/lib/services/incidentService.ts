import { prisma } from "@/lib/prisma"

export async function getIncidentsByOrganization(organizationId: string) {
  return prisma.incident.findMany({
    where: { organizationId },
    orderBy: { createdAt: "desc" }
  })
}

export async function createIncident(data: {
  title: string
  description: string
  status: string
  severity: string
  organizationId: string
  reporterId: string
  assigneeId?: string
  internalNotes?: string
}) {
  const incident = await prisma.incident.create({
    data,
    include: {
      reporter: true,
      assignee: true
    }
  })

  if (data.severity === "critical") {
    // In real app, would trigger alerts here
  }

  return incident
}

export async function getIncidentById(id: string) {
  return prisma.incident.findUnique({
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
}

export async function updateIncident(id: string, data: {
  title?: string
  description?: string
  status?: string
  severity?: string
  assigneeId?: string
  internalNotes?: string
}) {
  if (data.severity === "critical") {
    // In real app, would trigger alerts here
  }

  return prisma.incident.update({
    where: { id },
    data,
    include: {
      reporter: true,
      assignee: true
    }
  })
}

