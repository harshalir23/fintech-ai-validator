interface CheckCardProps {
  title: string
  score: number
  status: 'pass' | 'warn' | 'fail'
  findings: string[]
}

export default function CheckCard({ title, score, status, findings }: CheckCardProps) {
  const statusConfig = {
    pass: { badge: 'inline-flex items-center gap-1 px-2.5 py-1 bg-success/10 text-success text-xs font-medium rounded', label: 'PASS' },
    warn: { badge: 'inline-flex items-center gap-1 px-2.5 py-1 bg-warning/10 text-warning text-xs font-medium rounded', label: 'WARN' },
    fail: { badge: 'inline-flex items-center gap-1 px-2.5 py-1 bg-error/10 text-error text-xs font-medium rounded', label: 'FAIL' },
  }

  const config = statusConfig[status]
  const percentage = (score / 100) * 100

  // Determine progress bar color
  const progressColor = score >= 80 ? 'bg-success' : score >= 50 ? 'bg-warning' : 'bg-error'

  return (
    <div className="bg-surface rounded-lg border border-border shadow-sm p-5 mb-4">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
        </div>
        <div className={config.badge}>
          {config.label}
        </div>
      </div>

      {/* Score Display */}
      <div className="mb-4">
        <div className="flex items-end justify-between mb-2">
          <span className="text-3xl font-bold text-text-primary">{score}</span>
          <span className="text-xs text-text-secondary">/100</span>
        </div>
        {/* Progress Bar */}
        <div className="w-full bg-surface-light rounded-full h-2 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Findings */}
      <div className="space-y-2">
        {findings.map((finding, idx) => (
          <div key={idx} className="flex gap-2 text-xs text-text-secondary">
            <span className="flex-shrink-0 w-4 text-center">
              {finding.startsWith('✓') && <span className="text-success">✓</span>}
              {finding.startsWith('⚠') && <span className="text-warning">⚠</span>}
              {finding.startsWith('✗') && <span className="text-error">✗</span>}
            </span>
            <span>{finding.replace(/^[✓⚠✗]\s*/, '')}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
