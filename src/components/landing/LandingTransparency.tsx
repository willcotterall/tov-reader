const stats = [
  { value: '91%', label: 'Overall confidence' },
  { value: '50+', label: 'Scholarly annotations' },
  { value: '7+', label: 'Contributing scholars' },
  { value: 'Open', label: 'Critiques & proposals' },
]

export default function LandingTransparency() {
  return (
    <section className="landing-transparency" id="transparency">
      <div className="landing-transparency__inner">
        <p className="landing-transparency__eyebrow">RADICAL TRANSPARENCY</p>
        <h2 className="landing-transparency__headline">
          Every decision, accountable
        </h2>
        <div className="landing-transparency__stats">
          {stats.map((stat) => (
            <div key={stat.label} className="landing-transparency__stat">
              <span className="landing-transparency__stat-value">{stat.value}</span>
              <span className="landing-transparency__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="landing-transparency__example">
          <div className="landing-transparency__example-header">
            <span className="landing-transparency__example-label">
              REAL EXAMPLE &mdash; JOHN 1:5
            </span>
          </div>
          <div className="landing-transparency__example-body">
            <p className="landing-transparency__example-verse">
              The light shines in the darkness, and the darkness did not{' '}
              <mark className="landing-transparency__example-word">overcome</mark>{' '}
              it.
            </p>
            <div className="landing-transparency__example-details">
              <div className="landing-transparency__example-detail">
                <span className="landing-transparency__detail-label">Greek</span>
                <span className="landing-transparency__detail-value">
                  katelaben ({'\u03BA\u03B1\u03C4\u03AD\u03BB\u03B1\u03B2\u03B5\u03BD'})
                </span>
              </div>
              <div className="landing-transparency__example-detail">
                <span className="landing-transparency__detail-label">Confidence</span>
                <span className="landing-transparency__detail-value landing-transparency__detail-value--score">
                  78%
                </span>
              </div>
              <div className="landing-transparency__example-detail">
                <span className="landing-transparency__detail-label">Alternative</span>
                <span className="landing-transparency__detail-value">
                  &ldquo;comprehend&rdquo; &mdash; the Greek carries both meanings
                </span>
              </div>
              <div className="landing-transparency__example-detail">
                <span className="landing-transparency__detail-label">Open critique</span>
                <span className="landing-transparency__detail-value">
                  &ldquo;The dual meaning of katelaben is the point. Any
                  single-word rendering loses half the theology.&rdquo;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
