import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    const commentId = crypto.randomUUID()
    const userId = body.userId || "anonymous"
    const createdAt = new Date().toISOString()
    
    await prisma.$executeRawUnsafe(
      `INSERT INTO comments (id, content, "incidentId", "userId", "createdAt")
       VALUES ('${commentId}', '${body.content}', '${id}', '${userId}', '${createdAt}')`
    )

    const comment = {
      id: commentId,
      content: body.content,
      incidentId: id,
      userId: userId,
      createdAt: createdAt
    }

    return NextResponse.json({ success: true, comment }, { status: 201 })
  } catch (error) {
    console.error("Error creating comment:", error)
    return NextResponse.json(
      { error: "Failed to create comment" },
      { status: 500 }
    )
  }
}