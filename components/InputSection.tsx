'use client'

import { useState, useCallback, memo } from 'react'

interface InputSectionProps {
  onSubmit: (data: { context: string; question: string }) => void
  isLoading: boolean
}

const TabContent = memo(function TabContent({
  activeTab,
  pasteText,
  setPasteText,
  fileName,
  setFileName,
  isLoading,
}: {
  activeTab: 'file' | 'paste'
  pasteText: string
  setPasteText: (text: string) => void
  fileName: string
  setFileName: (name: string) => void
  isLoading: boolean
}) {
  if (activeTab === 'paste') {
    return (
      <div>
        <label className="block text-xs font-semibold text-text-secondary mb-2 uppercase tracking-wide">
          Paste Context
        </label>
        <textarea
          value={pasteText}
          onChange={(e) => setPasteText(e.target.value)}
          placeholder="Paste your documentation, response, or content here..."
          className="bg-surface border border-border rounded-lg px-4 py-2.5 text-text-primary focus:outline-none focus:border-accent resize-none w-full h-32"
          disabled={isLoading}
        />
        <p className="text-xs text-text-secondary mt-2">{pasteText.length} characters</p>
      </div>
    )
  }

  return (
    <div>
      <label className="block text-xs font-semibold text-text-secondary mb-2 uppercase tracking-wide">
        Upload File
      </label>
      <div className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-accent">
        <input
          type="file"
          accept=".txt,.csv,.json"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) setFileName(file.name)
          }}
          className="hidden"
          id="file-upload"
          disabled={isLoading}
        />
        <label htmlFor="file-upload" className="cursor-pointer block">
          <svg className="w-8 h-8 text-text-secondary mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
          </svg>
          <p className="text-sm text-text-primary font-medium">Drop file or click to upload</p>
          <p className="text-xs text-text-secondary mt-1">Supports .txt, .csv, .json</p>
        </label>
      </div>
      {fileName && (
        <div className="mt-4 p-3 bg-surface-light rounded-lg border border-border">
          <p className="text-xs text-text-secondary">Uploaded:</p>
          <p className="text-sm text-text-primary font-medium">{fileName}</p>
        </div>
      )}
    </div>
  )
})

const InputSection = memo(function InputSection({ onSubmit, isLoading }: InputSectionProps) {
  const [activeTab, setActiveTab] = useState<'file' | 'paste'>('paste')
  const [fileName, setFileName] = useState<string>('')
  const [pasteText, setPasteText] = useState('')
  const [question, setQuestion] = useState('')

  const handleSubmit = useCallback(() => {
    const context = activeTab === 'file' ? fileName : pasteText
    if (context.trim() && question.trim()) {
      onSubmit({ context, question })
    }
  }, [activeTab, fileName, pasteText, question, onSubmit])

  const isSubmitDisabled = isLoading || !question.trim() || (!pasteText.trim() && !fileName)

  return (
    <div className="bg-surface rounded-lg border border-border shadow-sm p-6 mb-6">
      {/* Tabs */}
      <div className="flex gap-6 border-b border-border mb-6">
        <button
          onClick={() => setActiveTab('paste')}
          className={activeTab === 'paste' ? 'text-sm font-medium text-accent pb-2 border-b-2 border-accent' : 'text-sm font-medium text-text-secondary pb-2 hover:text-text-primary'}
        >
          Paste Text
        </button>
        <button
          onClick={() => setActiveTab('file')}
          className={activeTab === 'file' ? 'text-sm font-medium text-accent pb-2 border-b-2 border-accent' : 'text-sm font-medium text-text-secondary pb-2 hover:text-text-primary'}
        >
          Upload File
        </button>
      </div>

      {/* Tab Content */}
      <div className="mb-6">
        <TabContent
          activeTab={activeTab}
          pasteText={pasteText}
          setPasteText={setPasteText}
          fileName={fileName}
          setFileName={setFileName}
          isLoading={isLoading}
        />
      </div>

      {/* Question Field */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-text-secondary mb-2 uppercase tracking-wide">
          Question
        </label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="What do you want to validate about this content?"
          className="bg-surface border border-border rounded-lg px-4 py-2.5 text-text-primary focus:outline-none focus:border-accent resize-none w-full h-24"
          disabled={isLoading}
        />
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={isSubmitDisabled}
        className="px-4 py-2.5 bg-accent text-background rounded-lg font-medium hover:bg-accent/90 w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <span className="flex items-center gap-2 justify-center">
            <span className="inline-block w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
            Generating & Validating...
          </span>
        ) : (
          'Generate & Validate'
        )}
      </button>
    </div>
  )
})

export default InputSection
