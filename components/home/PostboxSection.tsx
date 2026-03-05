'use client'

import { motion } from 'framer-motion'
import { useAuth } from '@clerk/nextjs'
import Button from '@/components/ui/Button'
import Link from 'next/link'

export default function PostboxSection() {
  const { isSignedIn } = useAuth()

  return (
    <section className="py-24 px-4 bg-white rounded-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <div className="text-6xl mb-8">📮</div>
        <h2 className="text-4xl font-semibold text-[#3E3E3E] mb-4">
          Your Postbox
        </h2>
        <p className="text-lg text-[#8B7355] mb-8 max-w-2xl mx-auto">
          {isSignedIn
            ? "View your received letters"
            : "Sign in with your email to see if you have any letters waiting for you."
          }
        </p>

        {isSignedIn ? (
          <Link href="/postbox">
            <Button size="lg">
              View Postbox
            </Button>
          </Link>
        ) : (
          <Link href="/sign-in">
            <Button size="lg">
              Sign In
            </Button>
          </Link>
        )}
      </motion.div>
    </section>
  )
}
