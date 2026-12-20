export function StepProgress({ step, total }: { step: number; total: number }) {
  return <div className="progress" role="progressbar" aria-label="Page progress"
    aria-valuemin={1} aria-valuemax={total} aria-valuenow={step} aria-valuetext={'Step ' + step + ' of ' + total}>
    <div className="segments" aria-hidden="true">
      {Array.from({ length: total }, (_, index) => <span key={index} data-filled={index < step} />)}
    </div>
    <span aria-hidden="true">{step} / {total}</span>
  </div>
}
