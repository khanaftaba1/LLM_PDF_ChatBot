'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'

export default function PDFUploader() {
  const router = useRouter()
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = Array.from(e.dataTransfer.files)
    const pdfFile = files.find(file => file.type === 'application/pdf')
    
    if (pdfFile) {
      handleFileSelect(pdfFile)
    }
  }, [])

  const handleFileSelect = async (file: File) => {
    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file')
      return
    }

    setIsUploading(true)
    setUploadedFile(file)

    // TODO: Implement actual upload logic
    // For now, generate a mock document ID
    setTimeout(() => {
      setIsUploading(false)
      const documentId = `doc-${Date.now()}`
      console.log('File selected:', file.name, 'Document ID:', documentId)
      
      // Store document info (in real app, this would come from API)
      // For now, we'll navigate after user clicks "Start Chatting"
    }, 1500)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
        Upload PDF
      </h2>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          border-2 border-dashed rounded-lg p-12 text-center transition-all
          ${isDragging 
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
            : 'border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500'
          }
        `}
      >
        {isUploading ? (
          <div className="space-y-4">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
            <p className="text-slate-600 dark:text-slate-400">
              Processing {uploadedFile?.name}...
            </p>
          </div>
        ) : uploadedFile ? (
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full">
              <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-lg font-medium text-slate-900 dark:text-slate-100">
                {uploadedFile.name}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Ready to chat!
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <button
                onClick={() => {
                  const documentId = `doc-${Date.now()}`
                  router.push(`/chat/${documentId}`)
                }}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
              >
                Start Chatting
              </button>
              <button
                onClick={() => setUploadedFile(null)}
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                Upload another PDF
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full">
              <svg className="w-8 h-8 text-slate-600 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <div>
              <p className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
                Drag and drop your PDF here
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                or click to browse
              </p>
              <label className="inline-block">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileInput}
                  className="hidden"
                />
                <span className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg cursor-pointer transition-colors">
                  Select PDF
                </span>
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

