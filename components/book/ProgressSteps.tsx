type ProgressStepsProps = {
  current: 1 | 2 | 3
}

const STEPS = [
  { num: 1, label: 'Type' },
  { num: 2, label: 'Date & time' },
  { num: 3, label: 'Your info' },
] as const

export default function ProgressSteps({ current }: ProgressStepsProps) {
  return (
    <div className="book-progress" aria-label={`Step ${current} of 3`}>
      {STEPS.map((step, i) => (
        <span key={step.num} style={{ display: 'contents' }}>
          {i > 0 && <span className="book-progress-line" aria-hidden />}
          <span
            className={`book-progress-step ${current === step.num ? 'active' : ''} ${current > step.num ? 'done' : ''}`}
          >
            <span className="book-progress-dot" />
            Step {step.num} · {step.label}
          </span>
        </span>
      ))}
    </div>
  )
}
