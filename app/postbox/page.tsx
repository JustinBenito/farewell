import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { db } from '@/lib/db'
import { users, letters } from '@/lib/db/schema'
import { eq, desc } from 'drizzle-orm'
import LetterList from '@/components/postbox/LetterList'
import Link from 'next/link'

export default async function PostboxPage() {
  const { userId } = await auth()

  if (!userId) {
    redirect('/sign-in')
  }

  // Get user from database
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.clerkId, userId))
    .limit(1)

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-[#8B7355]">User not found. Please try signing in again.</p>
        </div>
      </div>
    )
  }

  // Get user's letters
  const userLetters = await db
    .select()
    .from(letters)
    .where(eq(letters.recipientId, user.id))
    .orderBy(desc(letters.sentAt))

  const unreadCount = userLetters.filter(l => !l.isRead).length

  return (
    <main className="min-h-screen py-8 px-4 md:py-16">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <Link
            href="/"
            className="inline-flex items-center text-[#3E3E3E] text-sm tracking-wider hover:text-[#8B7355] mb-6 transition-colors group"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
            <span className="ml-2">BACK TO HOME</span>
          </Link>

          <div className="flex items-start md:items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#3E3E3E] mb-2 tracking-tight">
                MAIL ROOM <span className="text-[#8B7355] font-normal">• {userLetters.length} LETTERS</span>
              </h1>
              {unreadCount > 0 && (
                <p className="text-sm md:text-base text-[#8B7355] tracking-wide">
                  {unreadCount} UNREAD
                </p>
              )}
            </div>
            <div className="text-4xl md:text-5xl">📮</div>
          </div>
        </div>

        {/* Letters Grid */}
        <LetterList letters={userLetters} />
      </div>
    </main>
  )
}
