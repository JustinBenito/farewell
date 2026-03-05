'use client'

import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'

interface FileUploadProps {
  onFileSelect: (file: File) => void
  isProcessing: boolean
}

export default function FileUpload({ onFileSelect, isProcessing }: FileUploadProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles[0]) {
      onFileSelect(acceptedFiles[0])
    }
  }, [onFileSelect])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
      'text/csv': ['.csv'],
    },
    maxFiles: 1,
    disabled: isProcessing,
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full"
    >
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-lg p-16 text-center cursor-pointer
          transition-all duration-200
          ${isDragActive ? 'border-[#8B7355] bg-[#FAF9F6] scale-[1.02]' : 'border-[#E5E1DA] hover:border-[#8B7355]'}
          ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input {...getInputProps()} />
        <div className="space-y-6">
          <div className="text-7xl">📄</div>
          {isDragActive ? (
            <p className="text-lg font-medium text-[#3E3E3E]">Drop your file here...</p>
          ) : (
            <>
              <p className="text-lg font-medium text-[#3E3E3E]">
                Drag & drop your Excel file here
              </p>
              <p className="text-sm text-[#8B7355]">
                or click to browse (.xlsx, .xls, .csv)
              </p>
            </>
          )}
        </div>
      </div>
    </motion.div>
  )
}
