'use client'

import { useState } from 'react'
import InputSection from '@/components/InputSection'
import ResultsPanel from '@/components/ResultsPanel'

interface ResultData {
  response: string
  grade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
  checks: {
    title: string
    score: number
    status: 'pass' | 'warn' | 'fail'
    findings: string[]
  }[]
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [inputData, setInputData] = useState({ context: '', question: '' })
  const [results, setResults] = useState<ResultData | null>(null)

  const handleSubmit = async (data: { context: string; question: string }) => {
    console.log('[v0] Form submitted with data:', data)
    setInputData(data)
    setIsLoading(true)

    // Simulate API call with timeout
    setTimeout(() => {
      // Mock result based on the question/context
      const mockResults: ResultData = {
        response: `Based on your analysis of "${data.context}", here are the key findings:\n\nThe content demonstrates clear communication with generally accurate representations. However, there are some areas that require attention for full compliance and regulatory alignment. The response appropriately addresses the core requirements while maintaining a professional tone suitable for the context.`,
        grade: 'C',
        checks: [
          {
            title: 'Quality Score',
            score: 85,
            status: 'pass',
            findings: ['Clear, professional language', 'Proper sentence structure', 'Appropriate tone for context'],
          },
          {
            title: 'PII Detection',
            score: 100,
            status: 'pass',
            findings: ['No personal information detected', 'No account numbers exposed', 'No email addresses found'],
          },
          {
            title: 'Misleading Content',
            score: 60,
            status: 'warn',
            findings: ['⚠ Unsubstantiated guarantee detected', '✓ No false promotions', '⚠ Missing risk disclaimers'],
          },
          {
            title: 'Compliance Risk',
            score: 70,
            status: 'warn',
            findings: ['⚠ Missing regulatory notice', '✓ No violations detected', '⚠ Needs additional disclaimers'],
          },
        ],
      }

      setResults(mockResults)
      setShowResults(true)
      setIsLoading(false)
      console.log('[v0] Results loaded:', mockResults)
    }, 2000)
  }

  const handleRegenerate = () => {
    console.log('[v0] Regenerating response')
    setIsLoading(true)
    setTimeout(() => {
      if (results) {
        setResults({
          ...results,
          response: `Regenerated response for "${inputData.context}":\n\nThis is an updated analysis that incorporates additional validation criteria and compliance frameworks. The assessment has been enhanced to provide more granular insights into content quality and risk factors.`,
        })
      }
      setIsLoading(false)
    }, 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Content Validation</h1>
        <p className="text-text-secondary">Upload or paste content to validate compliance, detect risks, and ensure quality standards.</p>
      </div>

      {/* Input Section */}
      <InputSection onSubmit={handleSubmit} isLoading={isLoading} />

      {/* Results Section */}
      {showResults && results && (
        <ResultsPanel
          response={results.response}
          grade={results.grade}
          checks={results.checks}
          context={inputData.context}
          question={inputData.question}
          onRegenerate={handleRegenerate}
        />
      )}
    </div>
  )
}
