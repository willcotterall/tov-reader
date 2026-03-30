// ============================================================
// TOV Journey — Version Phase Data
//
// 9 phases documenting the product evolution from V0.1 to V1.0.
// Each phase contains editorial prose, team quotes, key decisions,
// and a demo version identifier for VersionDemo styling.
// ============================================================

export interface TeamQuote {
  memberId: string
  quote: string
  sentiment: 'approval' | 'critique' | 'direction' | 'reflection'
}

export interface VersionPhase {
  id: string
  version: string
  title: string
  subtitle: string
  weekRange: string
  description: string
  teamMemberIds: string[]
  quotes: TeamQuote[]
  demoVersion: string
  keyDecisions: string[]
}

export const journeyPhases: VersionPhase[] = [
  // ——— V0.1: THE BLANK CANVAS ———
  {
    id: 'v01',
    version: 'V0.1',
    title: 'The Blank Canvas',
    subtitle: 'Before the first pixel, the architecture',
    weekRange: 'Weeks 1-2',
    description: `The investors had written the check. Eighteen people sat in a room with a whiteboard and a question: what does Scripture deserve?

Not what does it need — what does it deserve. Mara opened the first meeting with a five-minute silence. No one spoke. Then she wrote a single sentence on the board: "The text is the product." Everything flowed from that.

Omar spent the first week modeling the data. Not the UI, not the branding — the schema. A verse isn't a string. It's a graph node linked to annotations, to manuscripts, to scholars, to confidence levels. If the spine is wrong, nothing you hang on it will feel right. Elias built the build pipeline in parallel. Miriam flew to Munster to photograph P66 — the earliest substantial manuscript of John — and came back with a hard drive and a mandate: "Every annotation must be traceable to physical evidence."`,
    teamMemberIds: ['mara-chen', 'elias-grant', 'miriam-adeyemi', 'omar-hassan'],
    quotes: [
      {
        memberId: 'mara-chen',
        quote: 'I asked the team to sit in silence for five minutes before we wrote a single line of code. If we can\'t be still with the text, we have no business building a reader for it.',
        sentiment: 'direction',
      },
      {
        memberId: 'omar-hassan',
        quote: 'A verse is not a string. It\'s a node in a graph — linked to manuscripts, scholars, confidence levels, and a history of every change. Get the schema wrong and the product is a lie, no matter how beautiful.',
        sentiment: 'direction',
      },
      {
        memberId: 'elias-grant',
        quote: 'I built the first deployment pipeline before anyone had a component to deploy. The back of the fence matters. If the infrastructure is careless, every layer above it inherits that carelessness.',
        sentiment: 'reflection',
      },
      {
        memberId: 'miriam-adeyemi',
        quote: 'I flew to Munster and held P66 under glass — papyrus from 200 AD, the earliest John we have. I came back and told the team: every annotation we write must be traceable to something this real.',
        sentiment: 'direction',
      },
    ],
    demoVersion: 'blank-canvas',
    keyDecisions: [
      'Graph-based data model: verses link to annotations link to manuscripts',
      'Confidence scoring as a first-class schema field, not an afterthought',
      'Next.js App Router with static data at build time for performance',
      'No social features, no gamification, no streaks — decided on day one',
      'John 1 as the proof-of-concept chapter',
    ],
  },

  // ——— V0.2: THE TYPOGRAPHY FOUNDATION ———
  {
    id: 'v02',
    version: 'V0.2',
    title: 'The Typography Foundation',
    subtitle: 'Getting the voice right before the words',
    weekRange: 'Weeks 3-4',
    description: `Junichi arrived with a 40-page document called "The Geometry of Sacred Text." It defined every typographic decision: why body text is 19px and not 18 or 20. Why line-height is 1.78 and not 1.75 or 1.8. Why verse numbers are 0.5625rem in terracotta at 40% opacity.

Kwame pulled the color palette from physical artifacts. The paper color came from a scan of a 1611 King James Bible page. The gold came from a photograph of illuminated manuscript gilding at the British Library. The terracotta came from a Moroccan-leather Bible binding. Nothing was chosen from a color picker.

Ines translated it all into CSS in three days. She hand-wrote every custom property. The team watched the first render of John 1:1 in Instrument Serif on warm paper — and the room went quiet. Mara said one word: "Yes."`,
    teamMemberIds: ['junichi-morimoto', 'kwame-asante', 'ines-kowalski', 'mara-chen'],
    quotes: [
      {
        memberId: 'junichi-morimoto',
        quote: 'The font is the voice of the text. You don\'t save milliseconds by making God sound like Helvetica. I spent two weeks choosing between 19px and 20px. The difference is the difference between reading and browsing.',
        sentiment: 'direction',
      },
      {
        memberId: 'kwame-asante',
        quote: 'I scanned a page from a 1611 King James Bible. That warm, aged cream became #F6EFEE. The gold from a British Library manuscript became #B8922A. Every color in TOV has a physical ancestor.',
        sentiment: 'reflection',
      },
      {
        memberId: 'ines-kowalski',
        quote: 'Three days of CSS. No Figma file. I designed in the browser because the browser is the truth. When John 1:1 rendered for the first time in Instrument Serif on warm paper, I knew the foundation was right.',
        sentiment: 'approval',
      },
      {
        memberId: 'mara-chen',
        quote: 'When I saw the first render, I realized we were building something with material weight. The screen felt like paper. That\'s what "care is visible" means — the user senses it without naming it.',
        sentiment: 'approval',
      },
    ],
    demoVersion: 'typography',
    keyDecisions: [
      'Instrument Serif as the body typeface — warmth, not authority',
      'DM Sans for UI, JetBrains Mono for scholarly/code contexts',
      'Color palette derived from physical Bible artifacts, not color pickers',
      'Line-height 1.78, measure ~65 characters — optimized for immersive reading',
      'Custom CSS properties for every design token (4px grid system)',
      'Zero layout shift font loading strategy',
    ],
  },

  // ——— V0.3: THE SCHOLARLY LAYER ———
  {
    id: 'v03',
    version: 'V0.3',
    title: 'The Scholarly Layer',
    subtitle: 'Making 200 years of scholarship accessible',
    weekRange: 'Weeks 5-6',
    description: `Anna flew in from Cambridge with a USB drive containing her annotations for John 1 — every variant reading, every manuscript witness, every scholarly debate for 18 verses. The data was extraordinary. The challenge was presentation.

Omar and Miriam spent a week arguing about how to structure annotations. Omar wanted pure data elegance — every field normalized, every relationship explicit. Miriam wanted scholarly integrity — the ambiguity preserved, the uncertainty visible. They compromised: confidence levels as a first-class field, not a secondary indicator. Every word carries its own certainty score.

Daniel built the annotation overlay system: tap a word, see its story. Not a tooltip. Not a popup. A panel that rises from the bottom with weight and permanence, showing the Greek, the parsing, the confidence, the variants, the scholars who disagree. Ines gave it the visual gravity it needed — warm shadows, gold accents, and generous spacing that says "this information matters."`,
    teamMemberIds: ['anna-theodorakis', 'omar-hassan', 'miriam-adeyemi', 'daniel-reyes', 'ines-kowalski'],
    quotes: [
      {
        memberId: 'anna-theodorakis',
        quote: 'I handed the team my annotations and said: every word in verse 1 has a 2,000-year paper trail. If the product can\'t show that trail, we\'ve built another devotional app, not a scholarly tool.',
        sentiment: 'direction',
      },
      {
        memberId: 'miriam-adeyemi',
        quote: 'Omar wanted clean data. I wanted honest data. We fought for three days and agreed: confidence levels are not secondary metadata. They are the point. Every word must carry its own uncertainty.',
        sentiment: 'reflection',
      },
      {
        memberId: 'omar-hassan',
        quote: 'The annotation schema has 14 fields per word. Most apps store a string and a Strong\'s number. We store the full graph: variants, manuscripts, scholarly notes, confidence, version history. The schema IS the product.',
        sentiment: 'approval',
      },
      {
        memberId: 'daniel-reyes',
        quote: 'The evidence panel can\'t be a tooltip. A tooltip says: here\'s a fact. A panel that rises with weight says: here\'s a world. I built it to render in under 16ms because scholarship deserves both depth and speed.',
        sentiment: 'direction',
      },
      {
        memberId: 'ines-kowalski',
        quote: 'I gave the annotation panel warm shadows and generous padding. Information density without visual anxiety. The reader should feel invited to go deeper, not overwhelmed by the depth.',
        sentiment: 'reflection',
      },
    ],
    demoVersion: 'scholarly',
    keyDecisions: [
      'Confidence levels as a first-class field on every annotation',
      'Evidence panel (not tooltip) for annotation display',
      'Three confidence tiers: high (88%+), mid (75-87%), low (<75%)',
      '23 scholarly annotations validated for John 1',
      'Manuscript evidence displayed with date ranges and geographic context',
      'Gold dotted underlines for annotated words in Study mode',
    ],
  },

  // ——— V0.4: MOTION GIVES IT LIFE ———
  {
    id: 'v04',
    version: 'V0.4',
    title: 'Motion Gives It Life',
    subtitle: 'The choreography between stillness and movement',
    weekRange: 'Weeks 7-8',
    description: `Sofia arrived with a principle: "Motion is not decoration. Motion is information." She mapped every transition in the product as a choreographic score — entrance, presence, exit, and the relationships between elements that move simultaneously.

The verse entrance animations came first. As you scroll, verses don't snap into view — they rise gently from below, each one 0.08 seconds after the last, like lines of poetry appearing on a page as your eye travels down. The hero entrance followed: book name, then the horizontal rule scales from center, then the chapter number with a subtle scale, then the section title. Each element builds on the previous. It's not animation — it's choreography.

Elias and Daniel optimized everything to 60fps. Sofia specified GSAP with ScrollTrigger, and Ines implemented every curve to sub-millisecond precision. The reading experience went from static text to a living document — one that breathes when you scroll and rests when you stop.`,
    teamMemberIds: ['sofia-ravel', 'daniel-reyes', 'ines-kowalski', 'elias-grant'],
    quotes: [
      {
        memberId: 'sofia-ravel',
        quote: 'I choreographed the verse entrance like a dance: 0.08s stagger, power2.out easing, y: 16 to 0. Each verse arrives like a breath. The scroll velocity is the user\'s emotional tempo — the motion must respect it.',
        sentiment: 'direction',
      },
      {
        memberId: 'daniel-reyes',
        quote: 'Sofia\'s motion specs are poetry, but poetry that runs at 60fps is my problem. I profiled every ScrollTrigger callback and eliminated a 4ms layout thrash that no one else could see. The user can\'t name it, but they feel it.',
        sentiment: 'reflection',
      },
      {
        memberId: 'ines-kowalski',
        quote: 'Sofia specifies the easing. I implement it and then adjust by 20ms because I can feel the difference on a real device. The hero entrance timeline — book, rule, number, section — took forty iterations to feel inevitable.',
        sentiment: 'reflection',
      },
      {
        memberId: 'elias-grant',
        quote: 'We dynamically import GSAP so the critical path stays clean. ScrollTrigger loads after first paint. The user sees text immediately and feels the motion only when they scroll. Performance is a design decision.',
        sentiment: 'approval',
      },
    ],
    demoVersion: 'motion',
    keyDecisions: [
      'GSAP with ScrollTrigger for all scroll-driven animations',
      'Dynamic import pattern — GSAP loads after first paint',
      'Verse stagger: 0.08s between sibling verses entering viewport',
      'Hero entrance: sequenced timeline (book, rule, number, section)',
      'useReducedMotion() gate respects prefers-reduced-motion',
      'gsap.context() scoped to container ref for proper cleanup',
    ],
  },

  // ——— V0.5: THE CONTEMPLATIVE TURN ———
  {
    id: 'v05',
    version: 'V0.5',
    title: 'The Contemplative Turn',
    subtitle: 'Building a product that slows you down to be with the text',
    weekRange: 'Weeks 9-10',
    description: `Ruth arrived with a question that changed everything: "If someone opens this at 4am because they can't sleep and need to read something — would this feature help or hurt?" She had spent a year in a Benedictine monastery. She knew what stillness required from a screen.

Lectio mode was her vision. Long-press a verse — a gold progress bar fills with an ease-out curve that accelerates at the end. Release, and the world dims. One verse remains. The rest fade to near-invisibility. The interface stops asking for decisions. You slow down and simply dwell with the text.

Lena designed the threshold — the sonic and haptic shift that marks the transition from reading to contemplation. Not a sound effect. A change in the quality of silence. Sofia choreographed the dimming: 600ms, ease-in-out, the surrounding verses dropping to 8% opacity. Mara tested it at 3am and wept. It shipped the next morning.`,
    teamMemberIds: ['ruth-vargas', 'lena-sjoberg', 'sofia-ravel', 'mara-chen'],
    quotes: [
      {
        memberId: 'ruth-vargas',
        quote: 'Most apps demand constant decisions — fast, shallow, anxious. Lectio mode asks nothing. I designed the rhythm so the reader can simply be present with the text. This is not a feature. It\'s a practice.',
        sentiment: 'direction',
      },
      {
        memberId: 'lena-sjoberg',
        quote: 'The most important moment in Lectio mode is the threshold — the shift from reading to contemplation. I designed it as a change in the quality of silence, not a sound. Below conscious attention, above felt presence.',
        sentiment: 'reflection',
      },
      {
        memberId: 'sofia-ravel',
        quote: 'The dimming animation is 600ms, ease-in-out. Surrounding verses drop to 8% opacity. I tested every value between 5% and 15%. At 8%, the verse is alone but not lonely. You sense context without being distracted by it.',
        sentiment: 'reflection',
      },
      {
        memberId: 'mara-chen',
        quote: 'I tested Lectio mode at 3am because Ruth told me to. She was right. At 3am you understand what this product is for. It\'s not a reading app. It\'s a companion for the moments when you need one.',
        sentiment: 'approval',
      },
    ],
    demoVersion: 'contemplative',
    keyDecisions: [
      'Long-press activation with gold progress bar (ease-out curve)',
      'Surrounding verses at 8% opacity — alone but not lonely',
      'No decisions required in Lectio mode — zero attentional metabolism',
      'Gentle word-by-word glow on focused verse',
      'The 4am test: would this feature help someone who can\'t sleep?',
    ],
  },

  // ——— V0.6: INTELLIGENCE, NOT CHATBOTS ———
  {
    id: 'v06',
    version: 'V0.6',
    title: 'Intelligence, Not Chatbots',
    subtitle: 'AI that cites sources and acknowledges uncertainty',
    weekRange: 'Weeks 11-12',
    description: `Priya had spent two years at Anthropic teaching language models to cite sources. Now she brought that discipline to Scripture. The principle was absolute: the AI cannot say anything it cannot source. No theologizing. No devotional commentary. "The manuscript evidence suggests" — never "this verse means."

Alex designed the interaction model with a hermeneutic philosopher's precision. The AI appears differently in each mode. In Read mode, it's ambient — a subtle contextual note appears when a word carries unusual weight. In Study mode, the Ask Box is one tap away, and the answers come with citations, confidence scores, and acknowledgments of scholarly disagreement. In Lectio mode, the AI is absent. Completely. Silence is not a gap to fill.

Daniel built the X-ray mode: tap a word and see the Greek above the English, the parsing in monospace below, confidence borders around each segment. Miriam validated every AI-generated insight against three lexical resources before it could ship. The result is an AI layer that feels like a brilliant scholar whispering in your ear — not a chatbot vomiting tokens.`,
    teamMemberIds: ['priya-chakrabarti', 'alex-park', 'miriam-adeyemi', 'daniel-reyes'],
    quotes: [
      {
        memberId: 'priya-chakrabarti',
        quote: 'I trained models on Koine Greek at Anthropic. Here, every AI insight is citation-first. The system says "the manuscript evidence suggests" and "three of seven scholars disagree." It never says "this verse means." That\'s not a limitation. It\'s integrity.',
        sentiment: 'direction',
      },
      {
        memberId: 'alex-park',
        quote: 'Hermeneutics asks: how do we understand a text? AI product design asks: how do we help someone understand a text? Same question, different century. In Lectio mode, the AI is silent. Silence is the most important AI feature we shipped.',
        sentiment: 'reflection',
      },
      {
        memberId: 'miriam-adeyemi',
        quote: 'Every AI-generated insight passes through me. I check it against BDAG, Louw-Nida, and Metzger before it ships. The AI is fast but it is not a scholar. My job is to ensure it never pretends to be one.',
        sentiment: 'critique',
      },
      {
        memberId: 'daniel-reyes',
        quote: 'X-ray mode renders Greek above English in real time. Inline bidirectional text with confidence borders and monospace parsing — without a single layout recalculation. This is what the rendering engine was built for.',
        sentiment: 'approval',
      },
    ],
    demoVersion: 'intelligence',
    keyDecisions: [
      'Citation-first AI: every insight links to manuscripts, scholars, or lexicons',
      'Three-mode AI presence: ambient (Read), active (Study), absent (Lectio)',
      'X-ray mode: Greek over English with parsing and confidence borders',
      'Confidence spectrum visualization (green/amber/red)',
      'Ask Box only available in Study mode',
      'Human validation: Dr. Adeyemi reviews every AI insight before shipping',
    ],
  },

  // ——— V0.7: EVERYONE BELONGS ———
  {
    id: 'v07',
    version: 'V0.7',
    title: 'Everyone Belongs',
    subtitle: 'If the Bible isn\'t accessible to everyone, we\'ve failed',
    weekRange: 'Weeks 13-14',
    description: `James caught 47 accessibility issues in his first review. Forty-seven. The gold-on-cream color combination? Contrast ratio of 2.8:1. WCAG requires 4.5:1. The confidence spectrum? Invisible to all three types of color blindness. The annotation panel? No keyboard navigation. The verse numbers? No semantic relationship to their verses in the DOM.

He didn't just file bugs. He rebuilt. He restructured the HTML so screen readers could navigate verse-by-verse with context announcements. He redesigned the confidence colors to work for every form of color vision. He added ARIA attributes to every interactive element. He built Dynamic Type support so the reader scales from 14px to 56px without breaking layout.

Naomi redesigned the data visualizations with James's constraints in mind. The manuscript evidence timeline gained texture patterns alongside color. The confidence indicators gained shape differentiation. Mara said: "We're not making the product accessible. We're removing the barriers we accidentally built." Ines rewrote components that same week. No one argued.`,
    teamMemberIds: ['james-whitfield', 'naomi-okafor', 'ines-kowalski', 'mara-chen'],
    quotes: [
      {
        memberId: 'james-whitfield',
        quote: 'I found 47 accessibility failures in the first review. I learned to code on a screen reader before I could afford glasses. Disability is not an edge case — it\'s a mismatched interaction, and this product had 47 mismatches.',
        sentiment: 'critique',
      },
      {
        memberId: 'naomi-okafor',
        quote: 'When James told me the confidence colors were invisible to colorblind users, I didn\'t just change the palette. I added shape differentiation — circles, triangles, squares — because color should never be the only signal.',
        sentiment: 'reflection',
      },
      {
        memberId: 'ines-kowalski',
        quote: 'James filed 47 issues. I rewrote components that same week. No argument, no pushback. Accessibility isn\'t a phase of the project — it\'s a debt we owed from day one. I paid it in code.',
        sentiment: 'approval',
      },
      {
        memberId: 'mara-chen',
        quote: 'We didn\'t "add accessibility." We removed the barriers we had accidentally built. That reframe changed how the whole team thinks. It\'s not a feature you add. It\'s harm you stop doing.',
        sentiment: 'direction',
      },
    ],
    demoVersion: 'accessible',
    keyDecisions: [
      'WCAG AA compliance as a non-negotiable requirement',
      'Screen reader navigation: verse-by-verse with context announcements',
      'Dynamic Type support: 14px to 56px without layout breakage',
      'Confidence spectrum redesigned for all forms of color vision',
      'Shape differentiation alongside color for data visualizations',
      'ARIA attributes on every interactive element',
      'Keyboard navigation for annotation panel and mode switching',
    ],
  },

  // ——— V0.8: THE STORY WE TELL ———
  {
    id: 'v08',
    version: 'V0.8',
    title: 'The Story We Tell',
    subtitle: 'Making the outside match the inside',
    weekRange: 'Weeks 15-16',
    description: `The product was extraordinary. Nobody knew it existed. Tobias wrote the landing page copy in a single sitting. "Every word accountable. Every decision transparent." Kwame designed the visual hierarchy: eyebrow, headline, three-mode explanation, the transparency stats, the John 1 preview. Ines built it in a day.

Sarah defined the audience with surgical precision: "We are building for the 2 million people who want to read the Bible with the same rigor and beauty they expect from The New York Times or a first-edition novel." Not 100 million. Two million. Those people are underserved by every Bible app on the market — apps that either dumb down the scholarship or uglify the reading experience. TOV serves the gap.

The go-to-market was deliberate: seminaries, theology departments, thoughtful churches. No push notifications. No engagement hacks. The metric that matters is reading depth — time spent per verse in Study mode, contemplation duration in Lectio mode, return frequency without prompting. Sarah has never sent a push notification.`,
    teamMemberIds: ['tobias-engstrom', 'sarah-chen-watanabe', 'kwame-asante', 'ines-kowalski'],
    quotes: [
      {
        memberId: 'tobias-engstrom',
        quote: 'I wrote the landing page in one sitting. "Every word accountable. Every decision transparent." The voice of TOV is a learned friend who has read more than you but never makes you feel small. I wrote every word to sound like that friend.',
        sentiment: 'reflection',
      },
      {
        memberId: 'sarah-chen-watanabe',
        quote: 'We don\'t need 100 million users. We need 2 million people who care about rigor and beauty. I\'ve never sent a push notification. The metric that matters is: do they come back without being asked?',
        sentiment: 'direction',
      },
      {
        memberId: 'kwame-asante',
        quote: 'The landing page needed to feel like the product — warm paper, gold leaf, generous space. Not a marketing page. An invitation. I designed the preview card with a drop shadow that references a physical page lifting off a desk.',
        sentiment: 'reflection',
      },
      {
        memberId: 'ines-kowalski',
        quote: 'Tobias wrote the copy. Kwame designed the visual hierarchy. I built the landing page in a single day because I don\'t wait for handoffs. The page IS the product, rendered at a different scale.',
        sentiment: 'approval',
      },
    ],
    demoVersion: 'marketing',
    keyDecisions: [
      'Landing page: same design tokens, same warmth as the reader',
      'Target audience: 2 million serious readers, not 100 million casual users',
      'Go-to-market: seminaries, theology departments, thoughtful churches',
      'No push notifications, no engagement hacks, no streaks',
      'Key metric: reading depth (time per verse), not DAU',
      'Contemplative growth: depth of session over frequency of opens',
    ],
  },

  // ——— V1.0: SHIP ———
  {
    id: 'v10',
    version: 'V1.0',
    title: 'Ship',
    subtitle: '18 people. 18 weeks. Every word accountable.',
    weekRange: 'Weeks 17-18',
    description: `Tobias read John 1 aloud while the entire team watched the product in action. His voice filled the room. The verses appeared as he spoke. The annotations glowed beneath the words. The evidence panel rose when he paused on "logos." Lectio mode dimmed the world when he went quiet.

No one moved. The text test passed.

Miriam ran the grandmother test: could she explain every annotation to her grandmother in Lagos? She could. Ruth ran the 4am test: would this help someone who couldn't sleep? It did. James ran the screen reader through every verse. Every annotation. Every panel transition. Zero failures. Mara looked at the team and said one word. The same word she'd said when the typography first rendered. The same word that ended every demo that deserved to live: "Ship."`,
    teamMemberIds: [
      'mara-chen', 'elias-grant', 'miriam-adeyemi',
      'junichi-morimoto', 'sofia-ravel', 'kwame-asante', 'lena-sjoberg', 'ruth-vargas',
      'daniel-reyes', 'ines-kowalski', 'omar-hassan', 'priya-chakrabarti', 'james-whitfield',
      'anna-theodorakis', 'tobias-engstrom', 'naomi-okafor',
      'alex-park', 'sarah-chen-watanabe',
    ],
    quotes: [
      {
        memberId: 'mara-chen',
        quote: 'Ship.',
        sentiment: 'approval',
      },
      {
        memberId: 'elias-grant',
        quote: 'First paint in 400ms on 3G. Every scroll handler under 4ms. The back of the fence is as clean as the front. We built this like it mattered.',
        sentiment: 'approval',
      },
      {
        memberId: 'miriam-adeyemi',
        quote: 'My grandmother in Lagos could follow every annotation. The scholarship is rigorous and the presentation is honest. This is what transparency looks like.',
        sentiment: 'approval',
      },
      {
        memberId: 'junichi-morimoto',
        quote: 'The type breathes. 19px, 1.78 line-height, terracotta verse numbers at 40% opacity. Every measurement was deliberate. The letterforms honor the text.',
        sentiment: 'approval',
      },
      {
        memberId: 'sofia-ravel',
        quote: 'Every transition has an entrance, a presence, and an exit. They are in harmony. The product choreography is complete.',
        sentiment: 'approval',
      },
      {
        memberId: 'kwame-asante',
        quote: 'It feels like a first-edition book found in Oxford. Warm paper, gold leaf. The screen has material weight. We achieved materiality.',
        sentiment: 'approval',
      },
      {
        memberId: 'lena-sjoberg',
        quote: 'The silence is designed. The threshold between reading and contemplation — you feel it shift. That shift is my life\'s work in two seconds.',
        sentiment: 'approval',
      },
      {
        memberId: 'ruth-vargas',
        quote: 'I tested it at 4am. The stillness slowed my heart rate. The dimmed verses held me. It helps. At the moment you need it most, it helps.',
        sentiment: 'approval',
      },
      {
        memberId: 'daniel-reyes',
        quote: 'Hebrew right-to-left, Greek polytonic, English left-to-right — in the same viewport, in under 16ms. The renderer is invisible, which means it\'s working.',
        sentiment: 'approval',
      },
      {
        memberId: 'ines-kowalski',
        quote: 'Zero fidelity loss between design and implementation. Every sub-pixel. Every easing curve. Every shadow. The CSS is the design.',
        sentiment: 'approval',
      },
      {
        memberId: 'omar-hassan',
        quote: 'The schema held. 14 fields per annotation, graph-structured, 50ms p99 response time. The foundation didn\'t crack.',
        sentiment: 'approval',
      },
      {
        memberId: 'priya-chakrabarti',
        quote: 'The AI never hallucinated. Every insight is cited. Every confidence score is justified. Intelligence without arrogance.',
        sentiment: 'approval',
      },
      {
        memberId: 'james-whitfield',
        quote: 'Zero accessibility failures. Screen reader navigation works verse-by-verse. Dynamic Type scales to 56px without breaking. The Bible is for everyone. Now the app is too.',
        sentiment: 'approval',
      },
      {
        memberId: 'anna-theodorakis',
        quote: 'Every variant reading is sourced. Every confidence level is defensible. Every annotation traces back to physical papyrus. The scholarship is real.',
        sentiment: 'approval',
      },
      {
        memberId: 'tobias-engstrom',
        quote: 'I read John 1 aloud and the product moved with my voice. The verses appeared as I spoke. It was no longer software. It was a companion.',
        sentiment: 'approval',
      },
      {
        memberId: 'naomi-okafor',
        quote: 'The confidence spectrum is navigable — not simplified. Color, shape, position. Every visualization makes the complex clear without hiding the complexity.',
        sentiment: 'approval',
      },
      {
        memberId: 'alex-park',
        quote: 'The AI knows when to speak and when to be silent. In Lectio mode, it\'s absent. That restraint is the hardest feature we shipped — and the most important.',
        sentiment: 'approval',
      },
      {
        memberId: 'sarah-chen-watanabe',
        quote: 'We built for 2 million people who want rigor and beauty. No streaks. No push notifications. They will come because it\'s good. And they will stay because it\'s true.',
        sentiment: 'approval',
      },
    ],
    demoVersion: 'ship',
    keyDecisions: [
      'The text test: Tobias reads John 1 aloud while the team watches',
      'The grandmother test: annotations must be explainable to a non-specialist',
      'The 4am test: features must help someone in a vulnerable moment',
      'Screen reader: zero failures across all components',
      'First paint: 400ms on 3G',
      'Every team member\'s approval before shipping V1.0',
    ],
  },
]
