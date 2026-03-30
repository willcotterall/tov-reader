export default function LandingHero() {
  return (
    <header className="landing-hero">
      {/* Faded Greek text — purely decorative ambient layer */}
      <div className="landing-hero__greek" aria-hidden="true">
        <span className="landing-hero__greek-text">
          {'\u1F18\u03BD \u1F00\u03C1\u03C7\u1FC7 \u1F26\u03BD \u1F41 \u03BB\u03CC\u03B3\u03BF\u03C2, \u03BA\u03B1\u1F76 \u1F41 \u03BB\u03CC\u03B3\u03BF\u03C2 \u1F26\u03BD \u03C0\u03C1\u1F78\u03C2 \u03C4\u1F78\u03BD \u03B8\u03B5\u03CC\u03BD, \u03BA\u03B1\u1F76 \u03B8\u03B5\u1F78\u03C2 \u1F26\u03BD \u1F41 \u03BB\u03CC\u03B3\u03BF\u03C2'}
        </span>
      </div>

      {/* Film grain overlay */}
      <div className="landing-hero__grain" aria-hidden="true" />

      <div className="landing-hero__content">
        <p className="landing-hero__eyebrow">THE OPEN VERSION</p>
        <h1 className="landing-hero__headline">
          The last English
          <br />
          Bible translation
        </h1>
        <p className="landing-hero__subtitle">
          Every previous translation was frozen the moment it went to print.
          TOV never freezes. It&apos;s a living translation — every word is a
          decision that can be questioned, improved, and updated by anyone.
        </p>
        <div className="landing-hero__ctas">
          <a href="/read/john/1" className="landing-hero__cta landing-hero__cta--primary">
            Begin Reading
          </a>
          <a href="#transparency" className="landing-hero__cta landing-hero__cta--secondary">
            See the Evidence
          </a>
        </div>
      </div>
      <div className="landing-hero__scroll-indicator">
        <span className="landing-hero__scroll-line" />
      </div>
    </header>
  )
}
