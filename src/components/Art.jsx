/* Project artwork: the real building blocks of each project as a small flow. */
export default function Art({ flow = [] }) {
  return (
    <ol className="art art-flow" aria-label="Architecture">
      {flow.map((step, i) => (
        <li key={step} style={{ '--k': i }}>{step}</li>
      ))}
    </ol>
  )
}
