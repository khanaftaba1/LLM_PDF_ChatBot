'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import ChatInterface from '@/components/ChatInterface'

export default function ChatPage() {
  const params = useParams()
  const router = useRouter()
  const [documentName, setDocumentName] = useState<string>('')
  const [isValid, setIsValid] = useState(false)

  useEffect(() => {
    const documentId = params.id as string
    
    // Validate document ID exists
    if (!documentId || documentId.trim() === '') {
      // Redirect to home if no valid document ID
      router.push('/')
      return
    }

    // TODO: Validate document exists in backend/API
    // For now, we'll allow access but in production, check against actual documents
    
    // Mock: Set document name from ID (in real app, fetch from API)
    // Format: doc-1234567890 -> "Document 1234567890"
    const cleanId = documentId.replace(/^doc-/, '')
    setDocumentName(cleanId ? `Document ${cleanId}` : 'Your PDF')
    setIsValid(true)
  }, [params.id, router])

  if (!isValid) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header with back button */}
        <header className="mb-8">
          <button
            onClick={() => router.push('/')}
            className="flex items-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 mb-4 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </button>
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Chat with PDF
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              {documentName}
            </p>
          </div>
        </header>

        {/* Chat Interface */}
        <div className="max-w-4xl mx-auto">
          <ChatInterface documentId={params.id as string} />
        </div>
      </div>
    </main>
  )
}

