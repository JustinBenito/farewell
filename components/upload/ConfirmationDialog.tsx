'use client'

import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'

interface ConfirmationDialogProps {
  count: number
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmationDialog({ count, onConfirm, onCancel }: ConfirmationDialogProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-8"
    >
      <div className="text-6xl mb-6">✉️</div>
      <h3 className="text-2xl font-semibold text-[#3E3E3E] mb-4">
        Ready to Send?
      </h3>
      <p className="text-lg text-[#8B7355] mb-8">
        You're about to send <span className="font-semibold text-[#3E3E3E]">{count} letters</span> to <span className="font-semibold text-[#3E3E3E]">{count} people</span>.
      </p>
      <div className="flex justify-center gap-4">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={onConfirm}>
          Send Letters
        </Button>
      </div>
    </motion.div>
  )
}
