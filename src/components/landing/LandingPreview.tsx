const verses = [
  {
    num: 1,
    text: (
      <>
        In the <mark>beginning</mark> was the <mark>Word</mark>, and the Word
        was with <mark>God</mark>, and the Word was God.
      </>
    ),
  },
  {
    num: 2,
    text: <>He was in the beginning with God.</>,
  },
  {
    num: 3,
    text: (
      <>
        All things <mark>came into being</mark> through him, and without him not
        one thing came into being.
      </>
    ),
  },
  {
    num: 4,
    text: (
      <>
        What has come into being in him was <mark>life</mark>, and the life was
        the <mark>light</mark> of all people.
      </>
    ),
  },
  {
    num: 5,
    text: (
      <>
        The light shines in the darkness, and the darkness did not{' '}
        <mark>overcome</mark> it.
      </>
    ),
  },
]

export default function LandingPreview() {
  return (
    <section className="landing-preview">
      <div className="landing-preview__inner">
        <p className="landing-preview__eyebrow">PROOF OF CONCEPT</p>
        <h2 className="landing-preview__headline">A glimpse of John 1</h2>
        <p className="landing-preview__note">
          John 1 is our proof of concept — 51 verses, 50+ scholarly
          annotations, every word accountable. Gold-highlighted words carry
          annotations you can explore.
        </p>
        <div className="landing-preview__frame">
          {verses.map((v) => (
            <div key={v.num} className="landing-preview__verse">
              <span className="landing-preview__verse-num">{v.num}</span>
              {v.text}
            </div>
          ))}
        </div>
        <div className="landing-preview__cta-wrap">
          <a href="/read/john/1" className="landing-preview__cta">
            Read the full chapter &rarr;
          </a>
        </div>
      </div>
    </section>
  )
}
