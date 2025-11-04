export interface User {
  id: string
  email: string
  name: string
  organizationId: string
  role: string
  apiKey?: string
}

export interface Incident {
  id: string
  title: string
  description: string
  status: string
  severity: string
  organizationId: string
  reporterId: string
  assigneeId: string | null
  internalNotes?: string | null
  createdAt: string | Date
  updatedAt: string | Date
  reporter?: User
  assignee?: User | null
  organization?: any
  comments?: Comment[]
}

export interface Comment {
  id: string
  content: string
  incidentId: string
  userId: string
  createdAt: string | Date
  user?: User
}

