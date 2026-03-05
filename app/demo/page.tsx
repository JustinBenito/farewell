import { db } from '@/lib/db'
import { letters } from '@/lib/db/schema'
import { desc } from 'drizzle-orm'
import LetterList from '@/components/postbox/LetterList'
import Link from 'next/link'

export default async function DemoPage() {
  // Get all letters for demo
  const allLetters = await db
    .select()
    .from(letters)
    .orderBy(desc(letters.sentAt))
    .limit(10)

  const unreadCount = allLetters.filter(l => !l.isRead).length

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

          <div className="flex items-start md:items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#3E3E3E] mb-2 tracking-tight">
                MAIL ROOM <span className="text-[#8B7355] font-normal">• {allLetters.length} LETTERS</span>
              </h1>
              {unreadCount > 0 && (
                <p className="text-sm md:text-base text-[#8B7355] tracking-wide">
                  {unreadCount} UNREAD
                </p>
              )}
            </div>
            <div className="text-4xl md:text-5xl">📮</div>
          </div>

          {/* Demo Notice */}
          <div className="bg-[#8B7355]/10 border border-[#8B7355]/30 rounded-lg p-4 md:p-6 mb-8">
            <h3 className="text-base md:text-lg font-semibold text-[#3E3E3E] mb-2">📝 Demo Mode</h3>
            <p className="text-sm md:text-base text-[#8B7355] mb-3">
              This is a preview of how letters are displayed. These are sample letters created by the seed script.
            </p>
            <p className="text-xs md:text-sm text-[#8B7355]">
              To use the real postbox with authentication, visit <code className="bg-white px-2 py-1 rounded text-xs">/postbox</code> after setting up Clerk.
            </p>
          </div>
        </div>

        {/* Letters Grid */}
        <LetterList letters={allLetters} />
      </div>
    </main>
  )
}
