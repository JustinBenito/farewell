'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import type { Letter } from '@/lib/db/schema'

interface LetterViewerProps {
  letter: Letter
  isOpen: boolean
  onClose: () => void
}

export default function LetterViewer({ letter, isOpen, onClose }: LetterViewerProps) {
  useEffect(() => {
    if (isOpen && !letter.isRead) {
      // Mark letter as read
      fetch('/api/letters/mark-read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ letterId: letter.id }),
      }).catch(console.error)
    }
  }, [isOpen, letter.isRead, letter.id])

  // Format date
  const date = new Date(letter.sentAt)
  const timeAgo = getTimeAgo(date)

  // Extract hashtags from first few words
  const hashtags = letter.message.split(' ').slice(0, 3).map(word =>
    '#' + word.toLowerCase().replace(/[^a-z0-9]/g, '')
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40"
            onClick={onClose}
          />

          {/* Letter Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            <div
              className="relative max-w-2xl w-full max-h-[85vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Paper with jagged bottom edge */}
              <div className="relative bg-[#F5F1E8] shadow-2xl overflow-y-auto max-h-[85vh]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), 98% calc(100% - 15px), 96% calc(100% - 22px), 94% calc(100% - 18px), 92% calc(100% - 25px), 90% calc(100% - 16px), 88% calc(100% - 23px), 86% calc(100% - 19px), 84% calc(100% - 26px), 82% calc(100% - 17px), 80% calc(100% - 24px), 78% calc(100% - 20px), 76% calc(100% - 27px), 74% calc(100% - 18px), 72% calc(100% - 25px), 70% calc(100% - 21px), 68% calc(100% - 28px), 66% calc(100% - 19px), 64% calc(100% - 26px), 62% calc(100% - 22px), 60% calc(100% - 29px), 58% calc(100% - 20px), 56% calc(100% - 27px), 54% calc(100% - 23px), 52% calc(100% - 30px), 50% calc(100% - 21px), 48% calc(100% - 28px), 46% calc(100% - 24px), 44% calc(100% - 31px), 42% calc(100% - 22px), 40% calc(100% - 29px), 38% calc(100% - 25px), 36% calc(100% - 32px), 34% calc(100% - 23px), 32% calc(100% - 30px), 30% calc(100% - 26px), 28% calc(100% - 33px), 26% calc(100% - 24px), 24% calc(100% - 31px), 22% calc(100% - 27px), 20% calc(100% - 34px), 18% calc(100% - 25px), 16% calc(100% - 32px), 14% calc(100% - 28px), 12% calc(100% - 35px), 10% calc(100% - 26px), 8% calc(100% - 33px), 6% calc(100% - 29px), 4% calc(100% - 36px), 2% calc(100% - 27px), 0 calc(100% - 20px))'
                }}
              >
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 hover:bg-white transition-colors z-10 text-[#3E3E3E] hover:text-[#8B7355]"
                >
                  ✕
                </button>

                {/* Paper clip decoration */}
                <div className="absolute top-0 left-12 text-6xl opacity-40 -rotate-45">
                  📎
                </div>

                {/* Letter content */}
                <div className="relative px-8 py-12 md:px-16 md:py-16 pb-20">
                  {/* Header with date and recipient */}
                  <div className="mb-8 border-b border-[#E5E1DA] pb-6">
                    <p className="text-xs tracking-[0.2em] text-[#8B7355] mb-4">
                      TO {letter.recipientName.toUpperCase()} • {timeAgo.toUpperCase()}
                    </p>

                    {/* Hashtags */}
                    <div className="flex flex-wrap gap-2">
                      {hashtags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs px-3 py-1 bg-white border border-[#E5E1DA] rounded-full text-[#8B7355]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Letter body */}
                  <div className="prose prose-base md:prose-lg max-w-none">
                    <p className="text-[#3E3E3E] whitespace-pre-wrap leading-relaxed font-serif">
                      {letter.message}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function getTimeAgo(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) return 'Today'
  if (days === 1) return '1d ago'
  if (days < 7) return `${days}d ago`
  if (days < 30) return `${Math.floor(days / 7)}w ago`
  if (days < 365) return `${Math.floor(days / 30)}mo ago`
  return `${Math.floor(days / 365)}y ago`
}
