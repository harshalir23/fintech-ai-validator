interface GradeBadgeProps {
  grade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
}

export default function GradeBadge({ grade }: GradeBadgeProps) {
  const gradeConfig = {
    A: { bg: 'from-success to-emerald-600', color: 'text-success', desc: 'Excellent' },
    B: { bg: 'from-emerald-500 to-teal-600', color: 'text-emerald-400', desc: 'Good' },
    C: { bg: 'from-yellow-500 to-amber-600', color: 'text-warning', desc: 'Fair' },
    D: { bg: 'from-orange-500 to-red-600', color: 'text-orange-400', desc: 'Poor' },
    E: { bg: 'from-error to-red-700', color: 'text-error', desc: 'Very Poor' },
    F: { bg: 'from-red-600 to-red-800', color: 'text-error', desc: 'Failed' },
  }

  const config = gradeConfig[grade]

  return (
    <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-surface-light border border-border">
      <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${config.bg} flex items-center justify-center shadow-lg`}>
        <span className="text-5xl font-bold text-white">{grade}</span>
      </div>
      <div className="text-center">
        <p className="text-xs text-text-secondary uppercase tracking-wide">Compliance Grade</p>
        <p className="text-sm text-text-secondary mt-1">{config.desc}</p>
      </div>
    </div>
  )
}
