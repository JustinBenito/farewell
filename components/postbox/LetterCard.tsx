'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import LetterViewer from './LetterViewer'
import type { Letter } from '@/lib/db/schema'

interface LetterCardProps {
  letter: Letter
  index: number
}

export default function LetterCard({ letter, index }: LetterCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  // Alternate between airmail striped and plain envelopes
  const hasAirmailBorder = index % 3 !== 0

  // Format date for stamp
  const date = new Date(letter.sentAt)
  const month = date.toLocaleString('en', { month: 'short' }).toUpperCase()
  const day = String(date.getDate()).padStart(2, '0')
  const year = date.getFullYear()

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="relative cursor-pointer group"
        onClick={() => setIsOpen(true)}
      >
        <div className={`
          relative overflow-hidden rounded-lg bg-[#F5F1E8]
          hover:shadow-xl transition-all duration-300 hover:scale-[1.02] hover:-rotate-1
          ${hasAirmailBorder ? 'border-[6px]' : 'border border-[#E5E1DA]'}
        `}
        style={hasAirmailBorder ? {
          borderImage: 'repeating-linear-gradient(45deg, #C85A4A 0, #C85A4A 10px, #5DADE2 10px, #5DADE2 20px) 6',
        } : {}}
        >
          {/* Unread indicator */}
          {!letter.isRead && (
            <div className="absolute top-3 left-3 w-2.5 h-2.5 bg-[#C85A4A] rounded-full animate-pulse z-10" />
          )}

          {/* Envelope content */}
          <div className="relative p-6 md:p-8">
            {/* Postmark wavy lines - top left */}
            <svg className="absolute top-6 left-6 w-16 h-4 opacity-60" viewBox="0 0 60 10">
              <path d="M 0 5 Q 5 0, 10 5 T 20 5 T 30 5 T 40 5 T 50 5 T 60 5" stroke="#3E3E3E" strokeWidth="0.8" fill="none"/>
              <path d="M 0 7 Q 5 2, 10 7 T 20 7 T 30 7 T 40 7 T 50 7 T 60 7" stroke="#3E3E3E" strokeWidth="0.8" fill="none"/>
            </svg>

            {/* Postage stamp - top right */}
            <div className="absolute top-4 right-4 flex flex-col items-center">
              {/* Stamp border with perforated edge effect */}
              <div className="relative bg-white p-2 border-2 border-dashed border-[#3E3E3E] rounded-sm">
                <div className="text-center">
                  <div className="text-[10px] font-semibold text-[#3E3E3E] tracking-wider">{month}</div>
                  <div className="text-xl font-bold text-[#3E3E3E] leading-none">{day}</div>
                  <div className="text-[8px] text-[#8B7355] mt-0.5">{year}</div>
                </div>
              </div>

              {/* Circular postmark */}
              <svg className="absolute -bottom-2 -right-2 w-12 h-12 opacity-50" viewBox="0 0 50 50">
                <circle cx="25" cy="25" r="20" stroke="#3E3E3E" strokeWidth="1" fill="none"/>
                <circle cx="25" cy="25" r="15" stroke="#3E3E3E" strokeWidth="0.5" fill="none"/>
              </svg>
            </div>

            {/* Recipient */}
            <div className="mt-12 mb-6">
              <p className="text-[10px] md:text-xs text-[#8B7355] tracking-wider mb-1">TO</p>
              <p className="text-base md:text-lg font-medium text-[#3E3E3E]">{letter.recipientName}</p>
            </div>

            {/* Preview/Tags - extract first few words */}
            <div className="flex flex-wrap gap-2 mt-4">
              {letter.message.split(' ').slice(0, 3).map((word, i) => (
                <span
                  key={i}
                  className="text-[10px] px-2 py-0.5 bg-white/60 border border-[#E5E1DA] rounded-full text-[#8B7355]"
                >
                  #{word.toLowerCase().replace(/[^a-z0-9]/g, '')}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <LetterViewer
        letter={letter}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  )
}
