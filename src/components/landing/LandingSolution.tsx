const layers = [
  {
    label: 'The Engine',
    title: 'AI + scholars, working together',
    description:
      'The AI drafts from the critical Greek text. Scholars review, critique, and refine. Every rendering carries a confidence score. The translation improves every week.',
  },
  {
    label: 'The Reader',
    title: 'Three depths of engagement',
    description:
      'Read for beauty. Study for scholarship. Lectio for contemplation. Every word is a door into the translation\'s reasoning — tap it to see the evidence.',
  },
  {
    label: 'The Ecosystem',
    title: 'Open source, open data, open critique',
    description:
      'Anyone can see why every word was chosen, propose alternatives, and track the translation\'s evolution. The translation belongs to everyone.',
  },
]

export default function LandingSolution() {
  return (
    <section className="landing-solution">
      <div className="landing-solution__inner">
        <p className="landing-solution__eyebrow">THE TOV APPROACH</p>
        <h2 className="landing-solution__headline">
          A translation that grows
        </h2>
        <div className="landing-solution__columns">
          {layers.map((layer) => (
            <div key={layer.label} className="landing-solution__column">
              <span className="landing-solution__label">{layer.label}</span>
              <h3 className="landing-solution__title">{layer.title}</h3>
              <p className="landing-solution__desc">{layer.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
