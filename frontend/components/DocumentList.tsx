'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Document {
  id: string
  name: string
  uploadedAt: Date
  pageCount?: number
}

export default function DocumentList() {
  const router = useRouter()
  const [documents] = useState<Document[]>([
    // Mock data - will be replaced with actual data later
    // {
    //   id: '1',
    //   name: 'example.pdf',
    //   uploadedAt: new Date(),
    //   pageCount: 10,
    // },
  ])

  const handleDocumentClick = (docId: string) => {
    router.push(`/chat/${docId}`)
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
        Documents
      </h2>

      {documents.length === 0 ? (
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-full mb-4">
            <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-slate-500 dark:text-slate-400">
            No documents yet
          </p>
          <p className="text-sm text-slate-400 dark:text-slate-500 mt-2">
            Upload a PDF to get started
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {documents.map((doc) => (
            <div
              key={doc.id}
              onClick={() => handleDocumentClick(doc.id)}
              className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 dark:text-slate-100 truncate">
                    {doc.name}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {doc.pageCount ? `${doc.pageCount} pages` : 'Processing...'}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                    {doc.uploadedAt.toLocaleDateString()}
                  </p>
                </div>
                <button className="ml-2 text-slate-400 hover:text-red-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

