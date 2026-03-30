const modes = [
  {
    name: 'Read',
    tagline: 'Pure reading',
    description:
      'Warm serif typography. Gentle entrance animations. Distraction-free. Tap any word to see what\'s behind the translation.',
    visual: 'In the beginning was the Word...',
  },
  {
    name: 'Study',
    tagline: 'Full transparency',
    description:
      'Every word lights up with a confidence score. Open the evidence panel to see source text, textual variants, scholarly notes, and full version history.',
    visual: 'logos \u00b7 91% confidence',
  },
  {
    name: 'Lectio',
    tagline: 'Contemplative focus',
    description:
      'One verse at a time. Dimmed surroundings. Slow, focused reading. Lectio divina for the digital age.',
    visual: 'Be still, and know...',
  },
]

export default function LandingReader() {
  return (
    <section className="landing-reader">
      <div className="landing-reader__inner">
        <p className="landing-reader__eyebrow">THE READER</p>
        <h2 className="landing-reader__headline">
          One text, three ways to engage
        </h2>
        <div className="landing-reader__modes">
          {modes.map((mode) => (
            <div key={mode.name} className="landing-reader__mode">
              <div className="landing-reader__mode-preview">
                <span className="landing-reader__mode-visual">
                  {mode.visual}
                </span>
              </div>
              <span className="landing-reader__mode-name">{mode.name}</span>
              <span className="landing-reader__mode-tagline">{mode.tagline}</span>
              <p className="landing-reader__mode-desc">{mode.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
