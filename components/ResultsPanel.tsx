'use client'

import CheckCard from './CheckCard'
import GradeBadge from './GradeBadge'

interface ResultsPanelProps {
  response: string
  grade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
  checks: {
    title: string
    score: number
    status: 'pass' | 'warn' | 'fail'
    findings: string[]
  }[]
  context: string
  question: string
  onRegenerate: () => void
}

export default function ResultsPanel({
  response,
  grade,
  checks,
  context,
  question,
  onRegenerate,
}: ResultsPanelProps) {
  return (
    <div className="grid grid-cols-3 gap-6 mt-8">
      {/* Left Panel - Response (60%) */}
      <div className="col-span-2">
        <div className="bg-surface rounded-lg border border-border shadow-sm p-6">
          {/* Response Type Badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-accent/10 text-accent text-xs font-medium rounded">
              Chatbot Response
            </span>
          </div>

          {/* Generated Response */}
          <div className="mb-6 max-h-96 overflow-y-auto pr-3">
            <div className="text-sm leading-relaxed text-text-primary whitespace-pre-wrap">
              {response}
            </div>
          </div>

          {/* Footer with Context & Question */}
          <div className="border-t border-border pt-4 mt-4">
            <div className="bg-surface-light p-4 rounded-lg border border-border mb-4">
              <p className="text-xs text-text-secondary mb-1">Context</p>
              <p className="text-sm text-text-primary font-medium truncate">{context}</p>
            </div>
            <div className="bg-surface-light p-4 rounded-lg border border-border">
              <p className="text-xs text-text-secondary mb-1">Your Question</p>
              <p className="text-sm text-text-primary line-clamp-2">{question}</p>
            </div>
          </div>

          {/* Regenerate Button */}
          <button onClick={onRegenerate} className="px-4 py-2.5 bg-surface-light text-text-primary rounded-lg font-medium border border-border hover:bg-surface-light/80 w-full mt-4">
            Regenerate Response
          </button>
        </div>
      </div>

      {/* Right Panel - Compliance Dashboard (40%) */}
      <div className="col-span-1">
        <div className="sticky top-24">
          {/* Grade Badge */}
          <div className="mb-6">
            <GradeBadge grade={grade} />
          </div>

          {/* Check Cards - Scrollable Container */}
          <div className="max-h-96 overflow-y-auto pr-2 space-y-4">
            {checks.map((check, idx) => (
              <CheckCard
                key={idx}
                title={check.title}
                score={check.score}
                status={check.status}
                findings={check.findings}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
