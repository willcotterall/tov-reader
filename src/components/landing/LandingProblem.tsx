const problems = [
  {
    number: '01',
    title: 'Frozen in time',
    description:
      'Committees meet, decide, publish, freeze. The ESV was updated twice in 30 years. Language evolves. Scholarship advances. The translation stays the same.',
  },
  {
    number: '02',
    title: 'Hidden decisions',
    description:
      'Translation choices are buried in footnotes only scholars read. The reader never learns why "Word" and not "Reason," why "overcome" and not "comprehend."',
  },
  {
    number: '03',
    title: 'No accountability',
    description:
      'There\'s no mechanism for a Greek expert to say "this rendering is wrong" and have it addressed. No version history. No open critique. No recourse.',
  },
]

export default function LandingProblem() {
  return (
    <section className="landing-problem">
      <div className="landing-problem__inner">
        <h2 className="landing-problem__headline">
          Bible translation is broken
        </h2>
        <p className="landing-problem__subhead">
          The process hasn&apos;t changed in 400 years. A committee translates behind
          closed doors, publishes a finished product, and moves on. The reader
          is left to trust — or not.
        </p>
        <div className="landing-problem__cards">
          {problems.map((p) => (
            <div key={p.number} className="landing-problem__card">
              <span className="landing-problem__card-number">{p.number}</span>
              <h3 className="landing-problem__card-title">{p.title}</h3>
              <p className="landing-problem__card-desc">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
