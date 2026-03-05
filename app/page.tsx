'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@clerk/nextjs'
import Link from 'next/link'
import UploadModal from '@/components/upload/UploadModal'
import Postbox from '@/components/ui/Postbox'
import FarewellLetters from '@/components/home/FarewellLetters'

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { isSignedIn } = useAuth()

  return (
    <main className="h-screen w-full flex flex-col bg-[#FAF9F6] overflow-hidden">
      {/* Top Navigation with Title */}
      <div className="p-6 md:p-8 lg:px-12">
        {/* Top Row - Mail Room and Write Letter */}
        <div className="flex justify-between items-center mb-4 md:mb-6">
          {/* Mail Room Link - Top Left */}
          <Link
            href={isSignedIn ? "/postbox" : "/sign-in"}
            className="text-[#3E3E3E] text-sm md:text-base tracking-wider hover:text-[#8B7355] transition-colors flex items-center gap-2 group"
          >
            MAIL ROOM
            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
          </Link>

          {/* Write Letter Button - Top Right */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="border-2 border-[#3E3E3E] px-4 py-2 md:px-8 md:py-3 text-[#3E3E3E] text-xs md:text-base tracking-wider hover:bg-[#3E3E3E] hover:text-white transition-all active:scale-95"
          >
            WRITE A LETTER
          </button>
        </div>

        {/* Animated Farewell Letters - Center */}
        <div className="flex justify-center">
          <FarewellLetters />
        </div>
      </div>

      {/* Center Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-16 md:pb-20">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[#8B7355] text-xs md:text-sm tracking-[0.3em] mb-12 md:mb-16 text-center"
        >
          SOMEONE LEFT YOU A LETTER
        </motion.h1>

        {/* Postbox */}
        <Link href={isSignedIn ? "/postbox" : "/sign-in"}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="cursor-pointer"
          >
            <Postbox className="w-[180px] h-[270px] md:w-[240px] md:h-[360px]" />
          </motion.div>
        </Link>

        {/* Click to Open */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-[#8B7355] text-xs md:text-sm tracking-[0.3em] mt-12 md:mt-16 text-center"
        >
          CLICK TO OPEN
        </motion.p>
      </div>

      {/* Upload Modal */}
      <UploadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  )
}
