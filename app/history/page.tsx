export default function HistoryPage() {
  const validations = [
    {
      date: 'Feb 23, 2025',
      context: 'savings-account-promo.txt',
      question: 'Check for misleading claims and regulatory compliance',
      grade: 'C',
      checksPassed: 2,
    },
    {
      date: 'Feb 22, 2025',
      context: 'investment-guide.json',
      question: 'Validate for PII and compliance risks',
      grade: 'B',
      checksPassed: 3,
    },
    {
      date: 'Feb 21, 2025',
      context: 'email-campaign.txt',
      question: 'Assess content quality and compliance',
      grade: 'A',
      checksPassed: 4,
    },
  ]

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A':
        return 'bg-success/10 text-success'
      case 'B':
        return 'bg-emerald-500/10 text-emerald-400'
      case 'C':
        return 'bg-warning/10 text-warning'
      case 'D':
        return 'bg-orange-500/10 text-orange-400'
      default:
        return 'bg-error/10 text-error'
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Validation History</h1>
        <p className="text-text-secondary">View all your past content validations and compliance checks.</p>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-surface-light">
              <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Context</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Question</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Grade</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Checks Passed</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody>
            {validations.map((validation, idx) => (
              <tr key={idx} className="border-b border-border hover:bg-surface-light/50 transition-colors duration-200">
                <td className="px-6 py-4 text-sm text-text-primary">{validation.date}</td>
                <td className="px-6 py-4 text-sm text-text-primary font-medium">{validation.context}</td>
                <td className="px-6 py-4 text-sm text-text-secondary">{validation.question.substring(0, 40)}...</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded font-medium text-xs ${getGradeColor(validation.grade)}`}>
                    Grade {validation.grade}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-text-primary">{validation.checksPassed}/4</td>
                <td className="px-6 py-4">
                  <button className="text-accent hover:text-blue-400 text-sm font-medium transition-colors duration-200">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State (when no validations) */}
      {validations.length === 0 && (
        <div className="card p-12 text-center">
          <svg className="w-12 h-12 text-text-secondary mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-text-secondary">No validations yet. Start by validating your first content.</p>
        </div>
      )}
    </div>
  )
}
