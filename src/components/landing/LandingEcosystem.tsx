const pillars = [
  {
    label: 'Scholars',
    title: 'Peer-reviewed in the open',
    description:
      'Scholars contribute annotations, critiques, and variant analyses. Every contribution is attributed, versioned, and publicly reviewable.',
  },
  {
    label: 'AI',
    title: 'Drafts from the Greek, validated by humans',
    description:
      'The AI generates initial renderings from the critical Greek text with confidence scores. No rendering ships without human review. The AI is a tool, not an authority.',
  },
  {
    label: 'Community',
    title: 'The translation belongs to everyone',
    description:
      'Open critiques. Proposed renderings. Version tracking. The platform is open, the data is open, the process is open. Scripture that belongs to its readers.',
  },
]

export default function LandingEcosystem() {
  return (
    <section className="landing-ecosystem">
      <div className="landing-ecosystem__inner">
        <p className="landing-ecosystem__eyebrow">THE ECOSYSTEM</p>
        <h2 className="landing-ecosystem__headline">
          Built in the open, <em>for</em> the open
        </h2>
        <p className="landing-ecosystem__subhead">
          TOV isn&apos;t a product from a publisher. It&apos;s an open-source project
          where scholars, AI, and the community collaborate on the most
          transparent Bible translation ever made.
        </p>
        <div className="landing-ecosystem__pillars">
          {pillars.map((pillar) => (
            <div key={pillar.label} className="landing-ecosystem__pillar">
              <span className="landing-ecosystem__pillar-label">{pillar.label}</span>
              <h3 className="landing-ecosystem__pillar-title">{pillar.title}</h3>
              <p className="landing-ecosystem__pillar-desc">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
