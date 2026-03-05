'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative py-32 px-4 overflow-hidden bg-[#FAF9F6]">
      {/* Decorative letter images in background - will add later */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        {/* Placeholder for collage letters */}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold text-[#3E3E3E] mb-6 tracking-tight">
            Farewell Letters
          </h1>
          <p className="text-xl md:text-2xl text-[#8B7355] leading-relaxed max-w-2xl mx-auto">
            Send heartfelt farewell letters to your colleagues, friends, and loved ones.
            Simple, meaningful, and memorable.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
