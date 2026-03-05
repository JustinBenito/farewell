import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { users, letters, emailLogs } from '@/lib/db/schema'
import { sendBulkLetterNotifications } from '@/lib/email'
import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { nanoid } from 'nanoid'

const SendLettersSchema = z.object({
  letters: z.array(z.object({
    email: z.string().email(),
    name: z.string(),
    message: z.string(),
  })),
})

export async function POST(req: Request) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get user from database
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.clerkId, userId))
      .limit(1)

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Parse and validate request
    const body = await req.json()
    const { letters: letterData } = SendLettersSchema.parse(body)

    // Generate batch ID
    const batchId = nanoid()

    // Create letters in database
    const createdLetters = []
    for (const letter of letterData) {
      const letterId = nanoid()
      await db.insert(letters).values({
        id: letterId,
        recipientEmail: letter.email,
        recipientName: letter.name,
        message: letter.message,
        senderId: user.id,
        batchId,
        isRead: false,
        emailSent: false,
        sentAt: new Date(),
        createdAt: new Date(),
      })
      createdLetters.push({ id: letterId, ...letter })
    }

    // Send email notifications
    const emailResults = await sendBulkLetterNotifications(
      letterData.map(letter => ({
        recipientEmail: letter.email,
        recipientName: letter.name,
        senderName: user.name || undefined,
      }))
    )

    // Update email status in database and log results
    for (let i = 0; i < createdLetters.length; i++) {
      const letter = createdLetters[i]
      const result = emailResults[i]

      // Update letter email status
      await db
        .update(letters)
        .set({
          emailSent: result.success,
          emailSentAt: result.success ? new Date() : null,
        })
        .where(eq(letters.id, letter.id))

      // Log email result
      await db.insert(emailLogs).values({
        id: nanoid(),
        letterId: letter.id,
        recipientEmail: result.email,
        status: result.success ? 'sent' : 'failed',
        resendId: result.messageId || null,
        error: result.error || null,
        sentAt: new Date(),
      })
    }

    return NextResponse.json({
      success: true,
      batchId,
      totalSent: emailResults.filter(r => r.success).length,
      totalFailed: emailResults.filter(r => !r.success).length,
    })

  } catch (error) {
    console.error('Error sending letters:', error)
    return NextResponse.json(
      { error: 'Failed to send letters' },
      { status: 500 }
    )
  }
}
