'use client'

import { useState } from 'react'

interface InputSectionProps {
  onSubmit: (data: { context: string; question: string }) => void
  isLoading: boolean
}

export default function InputSection({ onSubmit, isLoading }: InputSectionProps) {
  const [activeTab, setActiveTab] = useState<'file' | 'paste'>('paste')
  const [fileName, setFileName] = useState<string>('')
  const [pasteText, setPasteText] = useState('')
  const [question, setQuestion] = useState('')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFileName(file.name)
      setUploadedFile(file)
    }
  }

  const handleSubmit = () => {
    const context = activeTab === 'file' ? fileName : pasteText
    if (context.trim() && question.trim()) {
      onSubmit({ context, question })
    }
  }

  return (
    <div className="card p-6 mb-6">
      {/* Tabs */}
      <div className="flex gap-6 border-b border-border mb-6">
        <button
          onClick={() => setActiveTab('paste')}
          className={`tab-underline ${activeTab === 'paste' ? 'active' : ''}`}
        >
          Paste Text
        </button>
        <button
          onClick={() => setActiveTab('file')}
          className={`tab-underline ${activeTab === 'file' ? 'active' : ''}`}
        >
          Upload File
        </button>
      </div>

      {/* Tab Content */}
      <div className="mb-6">
        {activeTab === 'paste' ? (
          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-2 uppercase tracking-wide">
              Paste Context
            </label>
            <textarea
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder="Paste your documentation, response, or content here..."
              className="textarea-field w-full h-32"
              disabled={isLoading}
              style={{
                color: pasteText ? '#f1f5f9' : undefined,
              }}
            />
            <p className="text-xs text-text-secondary mt-2">{pasteText.length} characters</p>
          </div>
        ) : (
          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-2 uppercase tracking-wide">
              Upload File
            </label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-accent transition-colors duration-200 cursor-pointer">
              <input
                type="file"
                accept=".txt,.csv,.json"
                onChange={handleFileUpload}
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
        )}
      </div>

      {/* Question Field */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-text-secondary mb-2 uppercase tracking-wide">
          Question
        </label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="What do you want to validate about this content? (e.g., Check for misleading claims, Verify compliance with regulations, etc.)"
          className="textarea-field w-full h-24"
          disabled={isLoading}
          style={{
            color: question ? '#f1f5f9' : undefined,
          }}
        />
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={isLoading || !question.trim() || (!pasteText.trim() && !fileName)}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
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
}
