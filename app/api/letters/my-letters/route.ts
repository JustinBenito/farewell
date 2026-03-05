import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { users, letters } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { desc } from 'drizzle-orm'

export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.clerkId, userId))
      .limit(1)

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Get all letters for this user
    const userLetters = await db
      .select()
      .from(letters)
      .where(eq(letters.recipientId, user.id))
      .orderBy(desc(letters.sentAt))

    return NextResponse.json({ letters: userLetters })

  } catch (error) {
    console.error('Error fetching letters:', error)
    return NextResponse.json(
      { error: 'Failed to fetch letters' },
      { status: 500 }
    )
  }
}
