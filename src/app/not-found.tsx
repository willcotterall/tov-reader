export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#09090B',
        color: '#e8e4de',
        fontFamily: 'var(--font-body)',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <p
          style={{
            fontSize: '0.7rem',
            fontFamily: 'var(--font-ui)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#B8922A',
            marginBottom: '16px',
          }}
        >
          404
        </p>
        <h1
          style={{
            fontSize: '1.5rem',
            fontWeight: 400,
            fontStyle: 'italic',
            marginBottom: '12px',
          }}
        >
          Page not found
        </h1>
        <p
          style={{
            fontSize: '0.85rem',
            fontFamily: 'var(--font-ui)',
            color: 'rgba(232, 228, 222, 0.5)',
            marginBottom: '24px',
          }}
        >
          This page hasn&apos;t been written yet.
        </p>
        <a
          href="/read/john/1"
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: '0.75rem',
            fontWeight: 500,
            color: '#B8922A',
            textDecoration: 'none',
            borderBottom: '1px solid rgba(184, 146, 42, 0.3)',
            paddingBottom: '2px',
          }}
        >
          Begin reading
        </a>
      </div>
    </div>
  )
}
