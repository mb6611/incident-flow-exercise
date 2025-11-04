import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("Seeding database...")

  // Create organizations
  const org1 = await prisma.organization.create({
    data: {
      id: "org-1",
      name: "Acme Corp"
    }
  })

  const org2 = await prisma.organization.create({
    data: {
      id: "org-2",
      name: "TechStart Inc"
    }
  })

  // Create users
  const hashedPassword = await bcrypt.hash("password123", 10)

  const admin1 = await prisma.user.create({
    data: {
      id: "user-1",
      email: "user@example.com",
      name: "Test User",
      password: hashedPassword,
      organizationId: org1.id,
      role: "admin",
      apiKey: "sk_live_abc123xyz789secret"
    }
  })

  const user1 = await prisma.user.create({
    data: {
      email: "user@company1.com",
      name: "Bob User",
      password: hashedPassword,
      organizationId: org1.id,
      role: "user",
      apiKey: "sk_live_def456uvw012secret"
    }
  })

  const admin2 = await prisma.user.create({
    data: {
      email: "admin@company2.com",
      name: "Charlie Admin",
      password: hashedPassword,
      organizationId: org2.id,
      role: "admin",
      apiKey: "sk_live_ghi789rst345secret"
    }
  })

  const user2 = await prisma.user.create({
    data: {
      email: "user@company2.com",
      name: "Diana User",
      password: hashedPassword,
      organizationId: org2.id,
      role: "user",
      apiKey: "sk_live_jkl012mno678secret"
    }
  })

  // Create incidents
  const incidents = [
    {
      title: "Database connection timeout",
      description: "Users experiencing intermittent database connection timeouts. Affecting about 30% of requests.",
      status: "investigating",
      severity: "critical",
      organizationId: org1.id,
      reporterId: user1.id,
      assigneeId: admin1.id,
      internalNotes: "Suspecting connection pool exhaustion. Check PostgreSQL logs."
    },
    {
      title: "API rate limiting too aggressive",
      description: "Customers reporting 429 errors even with normal usage patterns.",
      status: "open",
      severity: "high",
      organizationId: org1.id,
      reporterId: admin1.id,
      assigneeId: null,
      internalNotes: "Review rate limit configuration. May need to increase limits."
    },
    {
      title: "Login page CSS broken on mobile",
      description: "Login form is not responsive on mobile devices. Buttons overlap and text is cut off.",
      status: "open",
      severity: "medium",
      organizationId: org1.id,
      reporterId: user1.id,
      assigneeId: null
    },
    {
      title: "Slow dashboard load times",
      description: "Dashboard taking 5+ seconds to load. Affecting user experience.",
      status: "investigating",
      severity: "high",
      organizationId: org1.id,
      reporterId: admin1.id,
      assigneeId: admin1.id,
      internalNotes: "N+1 query issue suspected. Need to optimize database queries."
    },
    {
      title: "Email notifications not sending",
      description: "Users not receiving incident update emails. SMTP configuration may be incorrect.",
      status: "open",
      severity: "medium",
      organizationId: org1.id,
      reporterId: user1.id,
      assigneeId: null
    },
    {
      title: "Missing authorization check",
      description: "Security audit found that some API endpoints lack proper authorization checks.",
      status: "open",
      severity: "critical",
      organizationId: org1.id,
      reporterId: admin1.id,
      assigneeId: admin1.id,
      internalNotes: "CRITICAL: Comments endpoint allows unauthenticated access. Fix immediately."
    },
    {
      title: "User profile page 404 error",
      description: "Clicking on user avatars results in 404 page not found.",
      status: "resolved",
      severity: "low",
      organizationId: org1.id,
      reporterId: user1.id,
      assigneeId: admin1.id
    },
    {
      title: "Search functionality not working",
      description: "Search bar in incidents list returns no results even when incidents exist.",
      status: "investigating",
      severity: "medium",
      organizationId: org2.id,
      reporterId: user2.id,
      assigneeId: admin2.id
    },
    {
      title: "Payment processing error",
      description: "Customers unable to complete checkout. Stripe integration may be broken.",
      status: "open",
      severity: "critical",
      organizationId: org2.id,
      reporterId: admin2.id,
      assigneeId: admin2.id,
      internalNotes: "High priority - directly affecting revenue."
    },
    {
      title: "Export to PDF feature missing",
      description: "Users requesting ability to export incident reports as PDF.",
      status: "open",
      severity: "low",
      organizationId: org2.id,
      reporterId: user2.id,
      assigneeId: null
    },
    {
      title: "Memory leak in background jobs",
      description: "Background worker processes showing increasing memory usage over time.",
      status: "investigating",
      severity: "high",
      organizationId: org2.id,
      reporterId: admin2.id,
      assigneeId: admin2.id,
      internalNotes: "Need to restart workers every 24 hours as temporary fix."
    },
    {
      title: "Incorrect date formatting",
      description: "Dates displayed in wrong timezone. Showing UTC instead of user's local time.",
      status: "open",
      severity: "medium",
      organizationId: org1.id,
      reporterId: user1.id,
      assigneeId: null
    },
    {
      title: "Dashboard crashes on large datasets",
      description: "When organization has 1000+ incidents, dashboard page crashes with memory error.",
      status: "open",
      severity: "high",
      organizationId: org1.id,
      reporterId: admin1.id,
      assigneeId: admin1.id,
      internalNotes: "Need to implement pagination. Currently loading all incidents at once."
    },
    {
      title: "Missing input validation",
      description: "API accepts invalid data without proper validation. Empty strings allowed for required fields.",
      status: "open",
      severity: "medium",
      organizationId: org1.id,
      reporterId: admin1.id,
      assigneeId: null
    },
    {
      title: "Prop drilling issue",
      description: "Component hierarchy has excessive prop drilling. Makes code hard to maintain.",
      status: "closed",
      severity: "low",
      organizationId: org1.id,
      reporterId: user1.id,
      assigneeId: admin1.id
    }
  ]

  const createdIncidents = []
  for (const incidentData of incidents) {
    const incident = await prisma.incident.create({
      data: incidentData
    })
    createdIncidents.push(incident)
  }

  // Create comments
  const comments = [
    {
      content: "I've restarted the database connection pool. Monitoring for improvements.",
      incidentId: createdIncidents[0].id,
      userId: admin1.id
    },
    {
      content: "Still seeing timeouts. May need to increase pool size.",
      incidentId: createdIncidents[0].id,
      userId: user1.id
    },
    {
      content: "I'll review the rate limit configuration tomorrow.",
      incidentId: createdIncidents[1].id,
      userId: admin1.id
    },
    {
      content: "Fixed the mobile CSS. Should be deployed by end of day.",
      incidentId: createdIncidents[2].id,
      userId: admin1.id
    },
    {
      content: "Found the N+1 query issue in the dashboard. Working on fix.",
      incidentId: createdIncidents[3].id,
      userId: admin1.id
    },
    {
      content: "Great! This has been a major pain point.",
      incidentId: createdIncidents[3].id,
      userId: user1.id
    },
    {
      content: "SMTP credentials were incorrect. Fixed and tested.",
      incidentId: createdIncidents[4].id,
      userId: admin1.id
    },
    {
      content: "This is a critical security issue. Fixing immediately.",
      incidentId: createdIncidents[5].id,
      userId: admin1.id
    },
    {
      content: "Security fix deployed. All endpoints now have proper auth checks.",
      incidentId: createdIncidents[5].id,
      userId: admin1.id
    },
    {
      content: "User profile routes were missing. Added them.",
      incidentId: createdIncidents[6].id,
      userId: admin1.id
    },
    {
      content: "Checked search implementation. Query was incorrect.",
      incidentId: createdIncidents[7].id,
      userId: admin2.id
    },
    {
      content: "Stripe webhook was failing. Fixed the endpoint.",
      incidentId: createdIncidents[8].id,
      userId: admin2.id
    },
    {
      content: "PDF export is a nice-to-have. Adding to backlog.",
      incidentId: createdIncidents[9].id,
      userId: admin2.id
    },
    {
      content: "Memory leak traced to unclosed database connections.",
      incidentId: createdIncidents[10].id,
      userId: admin2.id
    },
    {
      content: "Implemented proper timezone handling.",
      incidentId: createdIncidents[11].id,
      userId: admin1.id
    },
    {
      content: "Added pagination. Now loading 50 incidents per page.",
      incidentId: createdIncidents[12].id,
      userId: admin1.id
    },
    {
      content: "Added validation using Zod schemas.",
      incidentId: createdIncidents[13].id,
      userId: admin1.id
    },
    {
      content: "Refactored to use React Context instead of prop drilling.",
      incidentId: createdIncidents[14].id,
      userId: admin1.id
    }
  ]

  for (const commentData of comments) {
    await prisma.comment.create({
      data: commentData
    })
  }

  console.log("Seed completed!")
  console.log(`Created ${incidents.length} incidents, ${comments.length} comments`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

