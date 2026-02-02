import PDFUploader from '@/components/PDFUploader'
import DocumentList from '@/components/DocumentList'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            AI PDF Reader
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Upload your PDFs and chat with them using AI
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {/* Left Sidebar - Document List */}
          <aside className="lg:col-span-1">
            <DocumentList />
          </aside>

          {/* Main Area - Upload */}
          <div className="lg:col-span-2">
            <PDFUploader />
          </div>
        </div>
      </div>
    </main>
  )
}
