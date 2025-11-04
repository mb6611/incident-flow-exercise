"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { Comment } from "@/types"

interface IncidentCommentsProps {
  incidentId: string
  comments: Comment[]
}

export default function IncidentComments({ incidentId, comments: initialComments }: IncidentCommentsProps) {
  const { data: session } = useSession()
  const [comments, setComments] = useState(initialComments)
  const [commentText, setCommentText] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const response = await fetch(`/api/incidents/${incidentId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        content: commentText, 
        userId: (session?.user as any)?.id || "user-1" 
      })
    })
    
    if (!response.ok) {
      console.error("Failed to post comment", response.status, response.statusText)
      return
    }
    
    const data = await response.json()
    
    setComments([...comments, data.comment])
    setCommentText("")
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mt-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Comments</h2>
      
      <div className="space-y-4 mb-6">
        {comments.map((comment) => (
          <div key={comment.id} className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-semibold text-gray-900 dark:text-gray-100">{comment.user?.name || "Unknown"}</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {new Date(comment.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="text-gray-700 dark:text-gray-300">{comment.content}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <textarea
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Add a comment..."
          className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
          rows={3}
        />
        <button
          type="submit"
          className="mt-2 px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded hover:bg-blue-700 dark:hover:bg-blue-800"
        >
          Post Comment
        </button>
      </form>
    </div>
  )
}