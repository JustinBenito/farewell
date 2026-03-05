import { headers } from 'next/headers'
import { Webhook } from 'svix'
import { WebhookEvent } from '@clerk/nextjs/server'
import { db } from '@/lib/db'
import { users, letters } from '@/lib/db/schema'
import { eq, and, isNull } from 'drizzle-orm'
import { nanoid } from 'nanoid'

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    throw new Error('Missing CLERK_WEBHOOK_SECRET')
  }

  // Get headers
  const headerPayload = await headers()
  const svix_id = headerPayload.get('svix-id')
  const svix_timestamp = headerPayload.get('svix-timestamp')
  const svix_signature = headerPayload.get('svix-signature')

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error: Missing headers', { status: 400 })
  }

  // Get body
  const payload = await req.json()
  const body = JSON.stringify(payload)

  // Verify webhook
  const wh = new Webhook(WEBHOOK_SECRET)
  let evt: WebhookEvent

  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent
  } catch (err) {
    console.error('Error verifying webhook:', err)
    return new Response('Error: Verification failed', { status: 400 })
  }

  const eventType = evt.type

  if (eventType === 'user.created' || eventType === 'user.updated') {
    const { id, email_addresses, first_name, last_name } = evt.data
    const email = email_addresses[0]?.email_address

    if (!email) {
      return new Response('Error: No email', { status: 400 })
    }

    try {
      // Check if user exists
      const existingUser = await db
        .select()
        .from(users)
        .where(eq(users.clerkId, id))
        .limit(1)

      const name = `${first_name || ''} ${last_name || ''}`.trim() || null

      if (existingUser.length > 0) {
        // Update existing user
        await db
          .update(users)
          .set({
            email,
            name,
            updatedAt: new Date(),
          })
          .where(eq(users.clerkId, id))
      } else {
        // Create new user
        await db.insert(users).values({
          id: nanoid(),
          clerkId: id,
          email,
          name,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
      }

      // Get the user ID
      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.clerkId, id))
        .limit(1)

      if (user) {
        // Link any existing letters to this user
        await db
          .update(letters)
          .set({ recipientId: user.id })
          .where(
            and(
              eq(letters.recipientEmail, email),
              isNull(letters.recipientId)
            )
          )
      }

      return new Response('Webhook processed', { status: 200 })
    } catch (error) {
      console.error('Database error:', error)
      return new Response('Error: Database operation failed', { status: 500 })
    }
  }

  return new Response('Webhook processed', { status: 200 })
}
