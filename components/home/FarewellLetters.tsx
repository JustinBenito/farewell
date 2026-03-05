'use client'

import { motion } from 'framer-motion'

const letters = ['f', 'a', 'r', 'e', 'w', 'e-2', 'l', 'l-2']

// Random size variations for each letter (between 0.85 and 1.15)
const sizeVariations = [1.05, 0.95, 1.1, 0.9, 1.0, 1.08, 0.92, 1.03]

export default function FarewellLetters() {
  return (
    <div className="flex items-center justify-center -space-x-15 md:-space-x-18 lg:-space-x-20">
      {letters.map((letter, index) => (
        <motion.img
          key={`${letter}-${index}`}
          src={`/letter-assets/${letter}.png`}
          alt={letter}
          className="object-contain"
          style={{
            width: `${20 * sizeVariations[index]}vw`,
            maxWidth: `${160 * sizeVariations[index]}px`,
            height: 'auto',
          }}
          initial={{ opacity: 0, y: -20, rotate: -10 }}
          animate={{
            opacity: 1,
            y: 0,
            rotate: 0,
          }}
          transition={{
            delay: index * 0.1,
            duration: 0.5,
            ease: 'easeOut',
          }}
          whileHover={{
            scale: 1.15,
            rotate: Math.random() * 20 - 10,
            transition: { duration: 0.2 },
            zIndex: 10,
          }}
        />
      ))}
    </div>
  )
}
