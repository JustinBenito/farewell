import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'
import path from 'path'
import { nanoid } from 'nanoid'

const sqlite = new Database(path.join(process.cwd(), 'local.db'))
const db = drizzle(sqlite, { schema })

async function seed() {
  console.log('🌱 Seeding database...')

  // Create a sample sender
  const senderId = nanoid()
  await db.insert(schema.users).values({
    id: senderId,
    clerkId: 'sample_sender_clerk_id',
    email: 'sender@example.com',
    name: 'Sarah Thompson',
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  // Create a sample recipient (you!)
  const recipientId = nanoid()
  await db.insert(schema.users).values({
    id: recipientId,
    clerkId: 'sample_recipient_clerk_id',
    email: 'you@example.com', // You'll sign in with this email
    name: 'John Doe',
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  // Sample letters with different messages
  const sampleLetters = [
    {
      message: `Dear Friend,

As I prepare to move on to my next chapter, I wanted to take a moment to express my gratitude for the incredible journey we've shared. Working alongside you has been one of the highlights of my career.

Your dedication, creativity, and unwavering support have made every challenge feel conquerable. The late nights, the brainstorming sessions, the victories we celebrated together - these memories will stay with me forever.

Thank you for being not just a colleague, but a true friend. I wish you all the success and happiness in the world.

With warm regards,
Sarah`,
      isRead: false,
      daysAgo: 1,
    },
    {
      message: `Hello,

I hope this letter finds you well. As I embark on a new adventure, I find myself reflecting on all the wonderful moments we've shared.

Your kindness and professionalism have been a constant source of inspiration. The way you handle challenges with grace and positivity is truly admirable.

Though we may be parting ways professionally, I hope our paths cross again. Until then, know that you've made a lasting impact on my life.

Best wishes,
Sarah Thompson`,
      isRead: false,
      daysAgo: 2,
    },
    {
      message: `My Dear Colleague,

As my time here comes to an end, I wanted to reach out and say thank you. Thank you for the laughter, the support, and the countless memories we've created together.

You have a rare gift of making everyone around you feel valued and appreciated. Never lose that spark that makes you so special.

I'm excited about what the future holds for both of us. Stay in touch!

All the best,
Sarah`,
      isRead: true,
      daysAgo: 5,
    },
    {
      message: `Hi there,

Just a quick note to say goodbye and good luck. It's been amazing working with you, and I'll miss our daily interactions.

Keep being awesome!

Cheers,
Sarah`,
      isRead: false,
      daysAgo: 0,
    },
    {
      message: `Dear Friend,

This isn't goodbye, it's see you later.

Thank you for everything. The projects we've completed together, the problems we've solved, and most importantly, the friendship we've built - these are treasures I'll carry with me.

Your talent and dedication inspire me every day. I have no doubt that amazing things are in store for you.

Let's stay in touch. Coffee soon?

Warmly,
Sarah Thompson`,
      isRead: true,
      daysAgo: 7,
    },
  ]

  const batchId = nanoid()

  for (const letter of sampleLetters) {
    const sentAt = new Date()
    sentAt.setDate(sentAt.getDate() - letter.daysAgo)

    await db.insert(schema.letters).values({
      id: nanoid(),
      recipientEmail: 'you@example.com',
      recipientName: 'John Doe',
      message: letter.message,
      isRead: letter.isRead,
      readAt: letter.isRead ? sentAt : null,
      sentAt,
      senderId,
      recipientId,
      batchId,
      emailSent: true,
      emailSentAt: sentAt,
      createdAt: sentAt,
    })
  }

  console.log('✅ Database seeded successfully!')
  console.log(`
📮 Sample letters created!

To view them:
1. Start the dev server: npm run dev
2. Go to http://localhost:3000
3. Click "Sign In"
4. Sign up/in with: you@example.com
5. You'll be redirected to /postbox with ${sampleLetters.length} sample letters!

Note: Since these are sample letters, they won't trigger Clerk authentication.
For real testing, you'll need to set up Clerk properly.
`)

  process.exit(0)
}

seed().catch(console.error)
