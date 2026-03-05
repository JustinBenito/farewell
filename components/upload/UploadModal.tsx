'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FileUpload from './FileUpload'
import ConfirmationDialog from './ConfirmationDialog'
import { parseExcelFile } from '@/lib/upload-parser'
import type { LetterRow } from '@/lib/upload-parser'
import Button from '@/components/ui/Button'

interface UploadModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function UploadModal({ isOpen, onClose }: UploadModalProps) {
  const [step, setStep] = useState<'upload' | 'confirm' | 'sending' | 'success'>('upload')
  const [parsedData, setParsedData] = useState<LetterRow[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [errors, setErrors] = useState<any[]>([])

  const handleFileSelect = async (file: File) => {
    setIsProcessing(true)
    setErrors([])

    const result = await parseExcelFile(file)

    if (result.success && result.data) {
      setParsedData(result.data)
      setStep('confirm')
    } else {
      setErrors(result.errors || [])
    }

    setIsProcessing(false)
  }

  const handleConfirm = async () => {
    setStep('sending')

    try {
      const response = await fetch('/api/letters/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ letters: parsedData }),
      })

      if (response.ok) {
        setStep('success')
        setTimeout(() => {
          onClose()
          resetModal()
        }, 3000)
      } else {
        const error = await response.json()
        console.error('Failed to send letters:', error)
        setErrors([{ row: 0, field: 'api', message: error.error || 'Failed to send letters' }])
        setStep('upload')
      }
    } catch (error) {
      console.error('Failed to send letters:', error)
      setErrors([{ row: 0, field: 'api', message: 'Network error. Please try again.' }])
      setStep('upload')
    }
  }

  const resetModal = () => {
    setStep('upload')
    setParsedData([])
    setErrors([])
    setIsProcessing(false)
  }

  const handleClose = () => {
    onClose()
    setTimeout(resetModal, 300)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-40"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-xl shadow-lg max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
              {step === 'upload' && (
                <>
                  <div className="mb-8">
                    <h2 className="text-2xl font-semibold text-[#3E3E3E] mb-2">Upload Letters</h2>
                    <p className="text-[#8B7355]">
                      Upload an Excel file with your farewell letters
                    </p>
                  </div>

                  <FileUpload
                    onFileSelect={handleFileSelect}
                    isProcessing={isProcessing}
                  />

                  <div className="mt-6 text-center">
                    <button
                      onClick={() => {
                        const link = document.createElement('a')
                        link.href = '/farewell-letters-template.xlsx'
                        link.download = 'farewell-letters-template.xlsx'
                        link.click()
                      }}
                      className="text-sm text-[#8B7355] hover:underline"
                    >
                      Download template
                    </button>
                  </div>

                  {errors.length > 0 && (
                    <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                      <p className="font-medium text-red-800 mb-2">Validation Errors:</p>
                      <ul className="space-y-1">
                        {errors.map((err, i) => (
                          <li key={i} className="text-sm text-red-600">
                            {err.row > 0 && `Row ${err.row}: `}
                            {err.message}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-8 flex justify-end">
                    <Button variant="secondary" onClick={handleClose}>
                      Cancel
                    </Button>
                  </div>
                </>
              )}

              {step === 'confirm' && (
                <ConfirmationDialog
                  count={parsedData.length}
                  onConfirm={handleConfirm}
                  onCancel={() => setStep('upload')}
                />
              )}

              {step === 'sending' && (
                <div className="text-center py-16">
                  <div className="text-6xl mb-6 animate-bounce">✉️</div>
                  <p className="text-xl font-medium text-[#3E3E3E]">Sending letters...</p>
                </div>
              )}

              {step === 'success' && (
                <div className="text-center py-16">
                  <div className="text-6xl mb-6">✅</div>
                  <p className="text-xl font-semibold text-[#3E3E3E] mb-2">Letters Sent!</p>
                  <p className="text-[#8B7355]">Recipients will be notified via email</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
