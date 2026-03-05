'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import UploadModal from '@/components/upload/UploadModal'

export default function WriteLetter() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <section className="py-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="mb-8">
            <h2 className="text-4xl font-semibold text-[#3E3E3E] mb-4">
              Send Letters
            </h2>
            <p className="text-lg text-[#8B7355] max-w-2xl mx-auto">
              Upload an Excel file with your farewell messages and send them to multiple recipients at once.
            </p>
          </div>

          <Button size="lg" onClick={() => setIsModalOpen(true)}>
            Write Letter
          </Button>
        </motion.div>
      </section>

      <UploadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
