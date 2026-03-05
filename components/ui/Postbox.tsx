'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Postbox({ className = "" }: { className?: string }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <svg
        viewBox="0 0 200 300"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Shadow */}
        <ellipse cx="100" cy="285" rx="60" ry="10" fill="#3E3E3E" opacity="0.2" />

        {/* Base */}
        <rect x="40" y="240" width="120" height="45" fill="#2C2C2C" rx="2" />

        {/* Main body */}
        <rect x="45" y="100" width="110" height="145" fill="#C85A4A" />

        {/* Top dome */}
        <path
          d="M 45 100 Q 45 60, 100 60 Q 155 60, 155 100 Z"
          fill="#C85A4A"
        />

        {/* Dome lines */}
        <line x1="55" y1="80" x2="55" y2="100" stroke="#A84838" strokeWidth="1.5" />
        <line x1="70" y1="70" x2="70" y2="100" stroke="#A84838" strokeWidth="1.5" />
        <line x1="85" y1="65" x2="85" y2="100" stroke="#A84838" strokeWidth="1.5" />
        <line x1="100" y1="63" x2="100" y2="100" stroke="#A84838" strokeWidth="1.5" />
        <line x1="115" y1="65" x2="115" y2="100" stroke="#A84838" strokeWidth="1.5" />
        <line x1="130" y1="70" x2="130" y2="100" stroke="#A84838" strokeWidth="1.5" />
        <line x1="145" y1="80" x2="145" y2="100" stroke="#A84838" strokeWidth="1.5" />

        {/* Letter slot */}
        <rect x="60" y="120" width="80" height="8" fill="#2C2C2C" rx="1" />

        {/* Lock/keyhole */}
        <circle cx="100" cy="180" r="12" fill="#2C2C2C" />
        <rect x="97" y="180" width="6" height="15" fill="#2C2C2C" />

        {/* POST OFFICE text */}
        <text
          x="100"
          y="225"
          textAnchor="middle"
          fill="#2C2C2C"
          fontSize="10"
          fontWeight="600"
          letterSpacing="1"
        >
          POST OFFICE
        </text>

        {/* Decorative lines on body */}
        <line x1="45" y1="240" x2="155" y2="240" stroke="#A84838" strokeWidth="2" />
        <line x1="45" y1="250" x2="155" y2="250" stroke="#2C2C2C" strokeWidth="1.5" />
        <line x1="45" y1="255" x2="155" y2="255" stroke="#2C2C2C" strokeWidth="1.5" />
      </svg>

      {/* White letter sliding out from slot */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
        initial={{ y: 0, opacity: 0 }}
        animate={{
          y: isHovered ? -30 : 0,
          opacity: isHovered ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 20,
        }}
        style={{
          top: '33%', // Position at the letter slot
        }}
      >
        <svg width="60" height="45" viewBox="0 0 60 45" fill="none">
          {/* White envelope */}
          <rect x="2" y="2" width="56" height="41" fill="#FEFCF8" stroke="#E5E1DA" strokeWidth="1.5" rx="2" />

          {/* Envelope flap lines */}
          <path d="M 2 2 L 30 25 L 58 2" stroke="#E5E1DA" strokeWidth="1.5" fill="none" />

          {/* Address lines */}
          <line x1="12" y1="18" x2="32" y2="18" stroke="#8B7355" strokeWidth="1" opacity="0.6" />
          <line x1="12" y1="24" x2="42" y2="24" stroke="#8B7355" strokeWidth="1" opacity="0.6" />
          <line x1="12" y1="30" x2="38" y2="30" stroke="#8B7355" strokeWidth="1" opacity="0.6" />

          {/* Small stamp in corner */}
          <rect x="45" y="6" width="10" height="12" fill="#C85A4A" opacity="0.7" rx="1" />
        </svg>
      </motion.div>
    </div>
  )
}
