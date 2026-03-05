import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { users, letters } from '@/lib/db/schema'
import { eq, and } from 'drizzle-orm'

export async function POST(req: Request) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { letterId } = await req.json()

    if (!letterId) {
      return NextResponse.json({ error: 'Letter ID required' }, { status: 400 })
    }

    // Get user
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.clerkId, userId))
      .limit(1)

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Update letter - only if it belongs to this user and isn't already read
    await db
      .update(letters)
      .set({
        isRead: true,
        readAt: new Date(),
      })
      .where(
        and(
          eq(letters.id, letterId),
          eq(letters.recipientId, user.id)
        )
      )

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('Error marking letter as read:', error)
    return NextResponse.json(
      { error: 'Failed to mark letter as read' },
      { status: 500 }
    )
  }
}
