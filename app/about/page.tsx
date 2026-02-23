export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-8 py-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-text-primary mb-2">About AI Validator</h1>
        <p className="text-text-secondary">Understanding our validation framework and mission.</p>
      </div>

      {/* Section 1: What it is */}
      <section className="mb-12">
        <div className="card p-8 mb-4">
          <h2 className="text-2xl font-bold text-text-primary mb-4">What is AI Validator?</h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            AI Validator is an enterprise-grade compliance tool designed to assess AI-generated and human-written content for regulatory adherence, quality, and risk factors. Whether you're validating chatbot responses, marketing copy, investment advice, or customer communications, AI Validator provides comprehensive compliance scoring across multiple dimensions.
          </p>
          <p className="text-text-secondary leading-relaxed">
            Our intelligent system analyzes content against industry standards, regulatory frameworks, and best practices to help organizations maintain compliance, protect user trust, and ensure content quality at scale.
          </p>
        </div>
      </section>

      {/* Section 2: Why it matters */}
      <section className="mb-12">
        <div className="card p-8 mb-4">
          <h2 className="text-2xl font-bold text-text-primary mb-4">Why It Matters</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-success/10">
                  <span className="text-success font-bold">✓</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-1">Regulatory Compliance</h3>
                <p className="text-text-secondary">Ensure your content meets industry regulations (FINRA, SEC, GDPR, etc.) and avoid costly violations.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-warning/10">
                  <span className="text-warning font-bold">⚠</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-1">Risk Mitigation</h3>
                <p className="text-text-secondary">Identify misleading claims, unsupported guarantees, and compliance gaps before they reach customers.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-error/10">
                  <span className="text-error font-bold">✗</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-1">Data Protection</h3>
                <p className="text-text-secondary">Automatically detect personally identifiable information (PII) and prevent accidental data exposure.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-accent/10">
                  <span className="text-accent font-bold">→</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-1">Quality Assurance</h3>
                <p className="text-text-secondary">Maintain consistent, professional content quality across all customer-facing communications.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: How it works */}
      <section className="mb-12">
        <div className="card p-8">
          <h2 className="text-2xl font-bold text-text-primary mb-6">How The Validation Process Works</h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="text-accent font-bold text-sm">1</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Upload or Paste Content</h3>
                <p className="text-text-secondary">Submit your content via file upload (TXT, CSV, JSON) or direct paste. Specify what you'd like validated.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="text-accent font-bold text-sm">2</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">AI Analysis & Validation</h3>
                <p className="text-text-secondary">Our system analyzes your content across multiple dimensions: quality, compliance risk, PII detection, and misleading content identification.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="text-accent font-bold text-sm">3</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Comprehensive Scoring</h3>
                <p className="text-text-secondary">Receive a compliance grade (A-F) and detailed scores for each validation check with actionable findings.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="text-accent font-bold text-sm">4</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Review & Act</h3>
                <p className="text-text-secondary">Review highlighted issues, regenerate content if needed, and save results for audit trails and compliance documentation.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-text-primary mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="card p-6">
            <h3 className="font-semibold text-text-primary mb-2">What types of content can I validate?</h3>
            <p className="text-text-secondary text-sm">Any text-based content: chatbot responses, marketing copy, emails, financial advice, documentation, and more. Supports TXT, CSV, and JSON file formats.</p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold text-text-primary mb-2">How long does validation take?</h3>
            <p className="text-text-secondary text-sm">Most validations complete in seconds. Processing time depends on content length and complexity.</p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold text-text-primary mb-2">Is my data secure and private?</h3>
            <p className="text-text-secondary text-sm">Yes. Your content is processed securely and is never stored for training purposes. All data is encrypted in transit and at rest.</p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold text-text-primary mb-2">What compliance frameworks does AI Validator cover?</h3>
            <p className="text-text-secondary text-sm">We cover multiple frameworks including FINRA, SEC, GDPR, CCPA, and general best practices for financial services, healthcare, and consumer-facing content.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
