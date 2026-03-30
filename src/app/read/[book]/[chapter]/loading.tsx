export default function Loading() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: 'var(--paper)' }}
    >
      <div className="flex flex-col items-center gap-4">
        {/* Pulsing gold dot */}
        <div
          className="w-3 h-3 rounded-full animate-pulse"
          style={{ background: 'var(--gold)' }}
        />
        <p
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 'var(--text-sm)',
            color: 'var(--ink-3)',
          }}
        >
          Loading chapter...
        </p>
      </div>
    </div>
  )
}
