// Document types
export interface Document {
  id: string
  name: string
  uploadedAt: Date
  pageCount?: number
  status?: 'processing' | 'ready' | 'error'
}

// Chat message types
export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  sources?: string[] // PDF page references
}

// Upload types
export interface UploadResponse {
  documentId: string
  status: 'success' | 'error'
  message?: string
}

