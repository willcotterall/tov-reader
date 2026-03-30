import type { Metadata } from 'next'
import '@/styles/translation.css'

export const metadata: Metadata = {
  title: 'Translation Methodology — TOV: The Open Version',
  description:
    'How TOV translates the Bible: a 15-pass pipeline from manuscript collation to community review. Every decision transparent, every rendering accountable.',
}

const PASSES = [
  {
    number: 1,
    name: 'Manuscript Collation',
    tagline: 'Start with the best text, not tradition',
    description:
      'We begin by collating the major critical editions — NA28, UBS5, Robinson-Pierpont, Tyndale House GNT — alongside the earliest papyri (P45, P66, P75) and major uncials (Sinaiticus, Vaticanus, Alexandrinus, Bezae). Every verse starts with the question: what did the author most likely write?',
    detail:
      'For the Gospel of John, this means giving priority to the Bodmer Papyri (P66 and P75, both ~200 CE), which provide our earliest witness to the Johannine text. Where these early papyri agree with the great Alexandrian uncials, we have strong confidence in the reading. Where they diverge, we document every variant and weight each reading transparently.',
    icon: '𐤀',
  },
  {
    number: 2,
    name: 'Textual Criticism',
    tagline: 'Weigh every variant, hide nothing',
    description:
      'Every significant textual variant is documented with manuscript evidence, tradition classification (Alexandrian, Byzantine, Western, Caesarean), and scholarly weight. We apply standard text-critical principles: prefer the earlier reading, the harder reading (lectio difficilior), the shorter reading, and the reading that best explains the origin of the others.',
    detail:
      'In John alone, we track major variants like μονογενὴς θεός vs μονογενὴς υἱός (1:18), the Pericope Adulterae (7:53–8:11), the angel at Bethesda (5:3b–4), and dozens of smaller variants that affect translation. Each variant gets a scholarly weight score (0–100) reflecting the strength of its manuscript support.',
    icon: '⚖',
  },
  {
    number: 3,
    name: 'Morphological Analysis',
    tagline: 'Parse every word to the root',
    description:
      'Every Greek word is parsed for part of speech, tense, voice, mood, person, number, gender, and case. This granular analysis ensures our English rendering respects the grammar of the source text — an aorist imperative is not the same as a present imperative, and the distinction matters for translation.',
    detail:
      'We use Strong\'s concordance numbers for cross-referencing but go beyond them: the same Strong\'s number can mask important grammatical distinctions. For instance, G1510 (εἰμί, "to be") appears in both the mundane "I am [a man]" and the theologically explosive absolute ἐγὼ εἰμί of John 8:58. Our parsing captures these differences.',
    icon: 'α',
  },
  {
    number: 4,
    name: 'Semantic Range Mapping',
    tagline: 'One Greek word rarely means one English word',
    description:
      'For each significant word, we map its full semantic range across the NT corpus and LXX (Septuagint). λόγος is not just "Word" — its range includes reason, speech, account, message, and cosmic principle. We document which sense fits each context and why.',
    detail:
      'This pass is critical for Johannine vocabulary, which is deceptively simple. John uses ~600 unique Greek words — far fewer than Paul or Luke — but loads each word with layers of meaning. "Light," "life," "truth," "world," "know," "believe," "glory" — each carries a distinctive Johannine semantic weight that must be mapped before translation begins.',
    icon: '⊕',
  },
  {
    number: 5,
    name: 'Intertextual Analysis',
    tagline: 'Hear the echoes the author intended',
    description:
      'The NT authors wrote within a web of Scripture. We trace every OT quotation, allusion, and echo — distinguishing between direct citations (marked with quotation formulas), clear allusions (shared vocabulary and structure), and subtler echoes (thematic resonance without verbal overlap).',
    detail:
      'John\'s Prologue alone echoes Genesis 1:1 ("In the beginning"), Proverbs 8 (Wisdom\'s role in creation), Isaiah 40:3 (voice in the wilderness), and Exodus 33–34 (glory, grace, truth). The Baptist\'s "Lamb of God" fuses Exodus 12 (Passover), Isaiah 53:7 (suffering servant), and possibly Genesis 22 (the binding of Isaac). We mark every cross-reference so readers can follow these threads.',
    icon: '⟷',
  },
  {
    number: 6,
    name: 'Translation Drafting',
    tagline: 'Render meaning, not just words',
    description:
      'With all the analytical work complete, we draft each verse in clear, contemporary English that preserves the meaning, tone, register, and literary texture of the original. We aim for a "transparent" translation philosophy — closer to formal equivalence than dynamic, but not slavishly literal where that would obscure meaning.',
    detail:
      'Our target is educated modern English — the language of a quality essay, not a textbook and not a sermon. We preserve chiasmus, inclusio, wordplay, and other literary devices where possible. When the Greek is ambiguous (e.g., ἄνωθεν meaning both "again" and "from above" in John 3:3), we choose the primary sense but flag the double meaning in the annotation.',
    icon: '✎',
  },
  {
    number: 7,
    name: 'Confidence Scoring',
    tagline: 'Quantify certainty — never pretend to be sure',
    description:
      'Every annotated word receives a confidence score from 0 to 100, classified as high (≥88%), mid (75–87%), or low (<75%). This score reflects our certainty that the English rendering accurately captures the source meaning, accounting for lexical ambiguity, textual variants, and scholarly disagreement.',
    detail:
      'Low confidence is not failure — it\'s honesty. When we render μονογενὴς θεός as "only God" in John 1:18 with 68% confidence, we\'re telling readers: the manuscript evidence points here, but serious scholars disagree, and the alternative "only-begotten Son" has substantial support. Traditional translations hide this uncertainty behind a footnote. We make it a first-class feature.',
    icon: '%',
  },
  {
    number: 8,
    name: 'Scholar Consultation',
    tagline: 'Real expertise, not artificial consensus',
    description:
      'Each annotation is enriched with notes from recognized scholars in the relevant field — textual criticism, Johannine studies, historical linguistics, systematic theology. We cite scholars by name, affiliation, and specialization so readers can evaluate the expertise behind each comment.',
    detail:
      'For John, our scholar notes draw on the work of C.K. Barrett (Durham), Raymond Brown (Yale/Union), Craig Keener (Asbury), D.A. Carson (Trinity), N.T. Wright (St Andrews), Richard Bauckham (St Andrews), Bart Ehrman (UNC), Bruce Metzger (Princeton), and others. We represent the full spectrum of scholarship — evangelical, mainline, Catholic, and critical.',
    icon: '🎓',
  },
  {
    number: 9,
    name: 'Alternative Renderings',
    tagline: 'Show what we didn\'t choose and why',
    description:
      'For every annotated word, we list plausible alternative translations and explain why we chose our rendering over the alternatives. If the translation team leans toward changing a rendering in a future version, we flag that with a "preferred alternative" marker.',
    detail:
      'This pass embodies our core philosophy: transparency. A reader should never wonder "why did they translate it this way?" Every decision is documented. If "Word" could also be "Reason" or "Message" in John 1:1, we say so. If "grace upon grace" could be "grace replacing grace," we explain the evidence for both.',
    icon: '⇄',
  },
  {
    number: 10,
    name: 'Critique Integration',
    tagline: 'Disagreement is a feature, not a bug',
    description:
      'We actively solicit critiques from scholars and the community. Each critique proposes an alternative rendering with supporting argumentation. Critiques can be voted on and are tracked as open, resolved, or rejected — never deleted. The count of open critiques is displayed prominently for each chapter.',
    detail:
      'A Bible translation that claims to be finished is a Bible translation that has stopped listening. Our critique system makes ongoing revision a structural feature of the translation. Readers can see where the text is actively contested and watch the scholarly conversation unfold in real time.',
    icon: '◇',
  },
  {
    number: 11,
    name: 'Version Control',
    tagline: 'Every change tracked, every version recoverable',
    description:
      'Every rendering change is tracked in a semantic changelog — who changed what, when, from what to what, and why. The version number follows semver conventions: major versions for theological reinterpretations, minor for translation improvements, patches for editorial corrections.',
    detail:
      'When we changed John 1:18 from "only-begotten Son" (v0.3) to "only God" (v0.5) based on Alexandrian manuscript evidence, the changelog records the exact change, the text-critical reasoning, and the committee responsible. Readers can see the full evolution of any rendering across versions.',
    icon: 'Δ',
  },
  {
    number: 12,
    name: 'Editorial Voice',
    tagline: 'Context without condescension',
    description:
      'Every verse receives an editorial note — a warm, contextual comment that helps readers understand what\'s happening in the passage without being preachy or condescending. We also include a reading question to invite reflection.',
    detail:
      'The editorial voice is that of a thoughtful guide who has spent years with the text and loves sharing what they\'ve found. Not a sermon, not a lecture — a conversation. "Notice how John places this scene right after the Sabbath controversy — the theological tension is building toward a climax."',
    icon: '¶',
  },
  {
    number: 13,
    name: 'Literary Analysis',
    tagline: 'Respect the architecture of the text',
    description:
      'We identify and annotate the literary structure of each passage: chiasmus, inclusio, parallelism, ring composition, narrative irony, and the distinctive Johannine technique of misunderstanding dialogues. Section breaks reflect the author\'s literary architecture, not chapter-and-verse conventions.',
    detail:
      'John 1:1–18 (the Prologue) is structured as a chiasmus with the incarnation (v14) at its center. John 9 (the man born blind) is a masterpiece of Johannine irony — the blind man gains sight while the seeing become blind. Our section breaks and thematic notes illuminate these structures.',
    icon: '⟨⟩',
  },
  {
    number: 14,
    name: 'Theological Significance Tagging',
    tagline: 'Not every word carries the same weight',
    description:
      'Each annotated word is tagged with a theological significance level: low, medium, high, or critical. Critical-level annotations mark words where the translation decision has major doctrinal implications — like "only God" vs "only-begotten Son" in John 1:18.',
    detail:
      'This helps readers focus their study. A casual reader can skim past low-significance annotations. A theology student can filter for high and critical annotations to understand where the translation\'s doctrinal commitments emerge. A pastor can use critical-level annotations to prepare honest sermons that acknowledge translation uncertainty.',
    icon: '◉',
  },
  {
    number: 15,
    name: 'Community Review',
    tagline: 'The translation belongs to everyone',
    description:
      'Every rendering, note, and score is published openly. The community can submit critiques, vote on proposed changes, and participate in the ongoing refinement of the translation. TOV is not "done" — it is alive, growing, and accountable to its readers.',
    detail:
      'This is what makes TOV fundamentally different from every Bible translation before it. The KJV committee met in secret. The NIV committee publishes only final decisions. TOV publishes everything — the evidence, the reasoning, the disagreements, the confidence levels, the change history. Every reader is a potential contributor. Every scholar is welcome to critique. The text improves because the conversation never stops.',
    icon: '∞',
  },
]

export default function TranslationPage() {
  return (
    <div className="tov-translation">
      {/* Hero */}
      <header className="tov-translation__hero">
        <p className="tov-translation__kicker">Translation Methodology</p>
        <h1 className="tov-translation__title">
          How We Translate<br />the Bible
        </h1>
        <p className="tov-translation__subtitle">
          A 15-pass pipeline from ancient manuscripts to modern English.
          Every decision transparent. Every rendering accountable.
          Every word version-controlled.
        </p>
      </header>

      {/* Philosophy section */}
      <section className="tov-translation__philosophy">
        <div className="tov-translation__philosophy-inner">
          <h2 className="tov-translation__section-title">Our Philosophy</h2>
          <div className="tov-translation__philosophy-grid">
            <div className="tov-translation__principle">
              <h3>Transparency Over Authority</h3>
              <p>
                Traditional Bible translations present a finished product — take it or leave it.
                TOV shows its work. Every translation decision comes with the evidence,
                the alternatives we considered, and our confidence level. We believe readers
                deserve to see the seams.
              </p>
            </div>
            <div className="tov-translation__principle">
              <h3>Living Over Frozen</h3>
              <p>
                Language changes. Scholarship advances. New manuscripts surface. A translation
                that was finished in 1611 — or 1978 — cannot account for what we&apos;ve learned since.
                TOV is version-controlled like software: continuously improved, with every change
                tracked and reversible.
              </p>
            </div>
            <div className="tov-translation__principle">
              <h3>Honesty Over Certainty</h3>
              <p>
                When we&apos;re not sure, we say so. Our confidence scoring system quantifies
                translation certainty on a 0–100 scale. A low confidence score isn&apos;t failure —
                it&apos;s integrity. The reader who knows where the text is contested is better
                equipped than the reader who thinks every word is settled.
              </p>
            </div>
            <div className="tov-translation__principle">
              <h3>Scholarly Breadth</h3>
              <p>
                We don&apos;t represent one theological tradition. Our scholar notes draw from
                evangelical, mainline Protestant, Catholic, Orthodox, and critical scholarship.
                The text belongs to everyone, and the conversation about its meaning should
                include everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The 15 passes */}
      <section className="tov-translation__passes">
        <div className="tov-translation__passes-inner">
          <h2 className="tov-translation__section-title">The 15-Pass Pipeline</h2>
          <p className="tov-translation__passes-intro">
            Every chapter of TOV passes through fifteen distinct analytical and editorial stages
            before publication. Here is exactly what each pass does and why it matters.
          </p>

          <div className="tov-translation__pass-list">
            {PASSES.map((pass) => (
              <article key={pass.number} className="tov-translation__pass">
                <div className="tov-translation__pass-number">
                  <span className="tov-translation__pass-icon">{pass.icon}</span>
                  <span className="tov-translation__pass-num">{String(pass.number).padStart(2, '0')}</span>
                </div>
                <div className="tov-translation__pass-content">
                  <h3 className="tov-translation__pass-name">{pass.name}</h3>
                  <p className="tov-translation__pass-tagline">{pass.tagline}</p>
                  <p className="tov-translation__pass-desc">{pass.description}</p>
                  <details className="tov-translation__pass-details">
                    <summary>Deep dive</summary>
                    <p>{pass.detail}</p>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison section */}
      <section className="tov-translation__compare">
        <div className="tov-translation__compare-inner">
          <h2 className="tov-translation__section-title">How TOV Compares</h2>
          <div className="tov-translation__table-wrap">
            <table className="tov-translation__table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Traditional Translations</th>
                  <th>TOV</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Translation decisions</td>
                  <td>Published as final</td>
                  <td>Documented with evidence &amp; alternatives</td>
                </tr>
                <tr>
                  <td>Confidence levels</td>
                  <td>Not disclosed</td>
                  <td>0–100 score on every annotated word</td>
                </tr>
                <tr>
                  <td>Textual variants</td>
                  <td>Footnotes (sometimes)</td>
                  <td>Full manuscript evidence, tradition, weight</td>
                </tr>
                <tr>
                  <td>Scholar commentary</td>
                  <td>Anonymous committee</td>
                  <td>Named scholars with affiliations</td>
                </tr>
                <tr>
                  <td>Version history</td>
                  <td>New edition every ~10 years</td>
                  <td>Semantic versioning, continuous updates</td>
                </tr>
                <tr>
                  <td>Community input</td>
                  <td>Not available</td>
                  <td>Open critique system with voting</td>
                </tr>
                <tr>
                  <td>Source language data</td>
                  <td>Behind the scenes</td>
                  <td>Greek/Hebrew, parsing, Strong&apos;s numbers visible</td>
                </tr>
                <tr>
                  <td>License</td>
                  <td>Copyright restricted</td>
                  <td>Open source</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="tov-translation__cta">
        <h2>See It in Action</h2>
        <p>
          Read the Gospel of John with full transparency — every annotation,
          variant, and scholar note at your fingertips.
        </p>
        <a href="/read/john/1" className="tov-translation__cta-btn">
          Read the Gospel of John
        </a>
      </section>

      {/* Footer */}
      <footer className="tov-translation__footer">
        <p>
          TOV: The Open Version &middot; A living, open-source Bible translation
        </p>
      </footer>
    </div>
  )
}
