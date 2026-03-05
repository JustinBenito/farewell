'use client'

import LetterCard from './LetterCard'
import type { Letter } from '@/lib/db/schema'

interface LetterListProps {
  letters: Letter[]
}

export default function LetterList({ letters }: LetterListProps) {
  if (letters.length === 0) {
    return (
      <div className="text-center py-24">
        <div className="text-7xl mb-6">📮</div>
        <h3 className="text-2xl font-semibold text-[#3E3E3E] mb-4">
          No Letters Yet
        </h3>
        <p className="text-lg text-[#8B7355]">
          Your postbox is empty. When someone sends you a letter, it will appear here.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {letters.map((letter, index) => (
        <LetterCard key={letter.id} letter={letter} index={index} />
      ))}
    </div>
  )
}
