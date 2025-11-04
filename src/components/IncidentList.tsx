"use client"

import { Incident } from "@/types"
import IncidentCard from "./IncidentCard"

interface IncidentListProps {
  incidents: Incident[]
  organizationId: string
}

export default function IncidentList({ incidents, organizationId }: IncidentListProps) {
  return (
    <div className="space-y-4">
      {incidents.map((incident) => (
        <IncidentCard
          key={incident.id}
          incident={incident}
          organizationId={organizationId}
        />
      ))}
    </div>
  )
}

