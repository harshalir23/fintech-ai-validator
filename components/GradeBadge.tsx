interface GradeBadgeProps {
  grade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
}

export default function GradeBadge({ grade }: GradeBadgeProps) {
  const gradeConfig = {
    A: { gradientFrom: '#10b981', gradientTo: '#059669', color: 'text-success', desc: 'Excellent' },
    B: { gradientFrom: '#06b6d4', gradientTo: '#0891b2', color: 'text-cyan-400', desc: 'Good' },
    C: { gradientFrom: '#f59e0b', gradientTo: '#d97706', color: 'text-warning', desc: 'Fair' },
    D: { gradientFrom: '#f97316', gradientTo: '#dc2626', color: 'text-orange-400', desc: 'Poor' },
    E: { gradientFrom: '#ef4444', gradientTo: '#b91c1c', color: 'text-error', desc: 'Very Poor' },
    F: { gradientFrom: '#dc2626', gradientTo: '#7f1d1d', color: 'text-error', desc: 'Failed' },
  }

  const config = gradeConfig[grade]

  return (
    <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-surface-light border border-border">
      <div 
        className="w-24 h-24 rounded-full flex items-center justify-center shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${config.gradientFrom} 0%, ${config.gradientTo} 100%)`,
        }}
      >
        <span className="text-5xl font-bold text-white">{grade}</span>
      </div>
      <div className="text-center">
        <p className="text-xs text-text-secondary uppercase tracking-wide">Compliance Grade</p>
        <p className="text-sm text-text-secondary mt-1">{config.desc}</p>
      </div>
    </div>
  )
}
