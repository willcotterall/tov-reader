# THINKING.md — TOV Bible Reader Architecture Reasoning

Written before any code. This document shapes every decision that follows.

---

## 1. CEO/Visionary Angle

If Bezos, Jobs, or Sam Altman got saved and decided to build the world's best AI Bible translation reader, they would obsess over **one thing**: reducing the distance between the reader and the original text to zero.

Jobs would insist the default reading experience is indistinguishable from opening a beautifully typeset book. No chrome, no toolbars, no "app" feeling. Just text on paper. He'd kill every feature that made the first 3 seconds of the experience feel like software. The reader opens, and you're reading John 1:1. Period. Everything else is progressive disclosure — it exists, but it earns its way onto the screen.

Bezos would obsess over the data model. Every verse is an API. Every annotation is a permalink. Every scholarly decision is a structured record that can be queried, compared, and built upon. He'd say: "We're not building a reader, we're building a platform that happens to have a reader as its primary interface." The URL structure matters. The JSON schema matters. The fact that a seminary student can `curl` a verse and get back structured scholarly apparatus — that matters.

Altman would focus on the AI layer as an amplifier, not a replacement. The AI doesn't translate Scripture in a black box — it surfaces evidence, weighs manuscript traditions, and shows its reasoning. The AI assistant answers questions like a scholar, not a chatbot. It cites sources. It says "the evidence is ambiguous" when it is. The AI is a telescope, not a oracle.

What they'd ruthlessly cut: social features, gamification, reading plans (at launch), community forums, user accounts (at launch), any feature that makes this feel like a "Christian app" rather than a world-class scholarly tool that happens to be about the Bible.

What would be embarrassingly simple on the surface: you open it and read. That's it. One column of beautiful serif text. But tap a word and the entire scholarly apparatus unfolds beneath your fingers like opening a watchcase to reveal the movement inside.

## 2. Scholar Angle

Logos Bible Software charges $500+ because it aggregates resources that are expensive to produce: lexicons (BDAG, $150 alone), critical apparatus (NA28/UBS5), commentary sets, and morphological databases. TOV can't replace BDAG's depth overnight, but it can do something Logos fundamentally cannot: **show the translation decision itself as a first-class scholarly object**.

In Logos, you look up a Greek word and get lexicon entries. In TOV, you look up a word and see: here's what we translated it as, here's why, here's the confidence level, here are the alternatives we considered, here are the manuscript witnesses, here's the scholar who argued for a different rendering, here's the critique thread, and here's the version history showing it was changed from "understand" to "overcome" in v0.4.

What a serious NT scholar needs that we must provide:
- **Morphological parsing** for every annotated Greek/Hebrew word
- **Manuscript evidence** with papyri, uncials, and minuscules cited by standard sigla (P66, P75, Aleph, B)
- **Textual variant apparatus** showing competing readings with their manuscript support
- **Scholarly weight** — not just "these manuscripts say X" but "here's why the scholarly consensus leans toward X"
- **Cross-references** that aren't just "see also" but show thematic and linguistic connections
- **Strong's numbers** for interoperability with existing tools
- **Confidence scoring** that is honest — a 68% confidence on μονογενὴς θεός is more trustworthy than a translation that just picks one and moves on

The key insight: we don't need to replicate Logos. We need to make the *translation process itself* the scholarly resource. No Bible translation has ever done this.

## 3. Pro Marketer Angle

The hook is the confidence score. No Bible translation has ever said "we're 72% sure about this word." That's simultaneously terrifying and magnetic. It makes news. It starts conversations. It's inherently shareable: "Did you know the translators of this Bible are only 63% sure John the Baptist said 'Son of God'? It might be 'Chosen One of God.'"

Shareability vectors:
- **Verse cards**: beautiful, typeset images with the TOV rendering + confidence indicator. Auto-generated, designed for Instagram/Twitter.
- **"Compare this word"**: share a link that opens directly to a word annotation showing the scholarly debate. Pastors will share these in sermon prep groups.
- **The changelog**: "TOV just updated John 1:18 based on new manuscript analysis" — this is a news event. Version-controlled Scripture is inherently newsworthy.
- **Denominational neutrality through transparency**: TOV doesn't pick sides on contested passages — it shows you the evidence and lets you see the weight. This makes it adoptable across traditions that normally can't agree on a translation.

What makes a pastor show this on Sunday morning: the ability to say "let me show you why this word matters" and pull up the annotation live. The footnote panel IS the sermon illustration. The confidence bar IS the teaching moment. The textual variant display IS the apologetics answer.

Return visit hooks: the living document nature. "John 1:5 was updated — see what changed." Notification-worthy events tied to actual scholarly work, not engagement farming.

## 4. Spiritual Formation Angle

Most Bible apps optimize for throughput: read more, read faster, complete your plan. TOV should optimize for *depth of encounter*.

**Lectio Divina mode** is not a gimmick — it's the application's conscience. It says: this text is not information to be consumed but a voice to be heard. Implementation must serve actual contemplative practice:
- Dim everything except one verse
- Generous whitespace — the verse floats in space
- No toolbars, no chrome, no annotations visible
- Keyboard/swipe navigation only — no scrolling
- Optional: subtle ambient background (not music — just warmth, like candle flicker in the color temperature)
- The mode should feel like entering a chapel after walking through a library

The transition between Study mode (maximum information density) and Lectio mode (maximum spaciousness) should be the UI's most dramatic moment. It communicates: this text operates on multiple levels, and the reader serves all of them.

Reading mode (default) occupies the middle — beautiful typography, minimal apparatus visible, but study features accessible on demand. This is where 80% of time is spent.

Progressive disclosure serves spiritual formation: the casual reader sees beauty. The student sees depth. The contemplative sees space. Same text, same page, different modes of attention.

## 5. Transparency/Trust Angle

TOV's killer differentiator: **radical transparency as a feature, not a liability**.

Every other Bible translation presents a finished product. "This is what the text says." Full stop. TOV says: "This is our best rendering, here's why, here's what we're less sure about, here's who disagrees, and here's how it's changed."

The UI must make this feel like *strength*, not weakness. Design cues:
- Confidence scores presented like a credit rating, not a warning label. High confidence = green, stable, trustworthy. Low confidence = not "danger" but "active research area" — amber/gold, intellectually exciting.
- Scholar notes presented like peer review, not corrections. Blue left border, academic tone, credentials visible.
- Critique threads presented like open-source issues — collaborative, constructive, version-tracked.
- The changelog presented like release notes for software people trust: "v0.5.0 — Updated rendering of katelaben based on Dr. Morrow's proposal to preserve semantic ambiguity."

The psychological frame: "We show our work because we're confident in our process, not because we're unsure of our conclusions."

The trust architecture: named scholars, visible credentials, public critique threads, version history. Every decision has a paper trail. This is how trust is built in open-source software, and it's how trust should be built in Bible translation.

## 6. Living Document Angle

Version-controlled Scripture is genuinely novel and potentially unsettling. The UI must normalize it.

Key design decisions:
- **Version badge** always visible but not alarming: "TOV v0.5.2 · Last updated March 2026" in the sidebar. Feels like a software version, because it is.
- **Change indicators** on individual words: a subtle marker (tiny dot, slight color shift) on words that changed in the most recent version. Visible in Study mode, hidden in Read mode.
- **Changelog as narrative**: not just "changed X to Y" but "Updated based on Dr. Smith's analysis of P66 fragment alignment with Codex Vaticanus." The changelog tells the story of the translation's evolution.
- **Diff view** (optional): toggle to see previous rendering with strikethrough and new rendering highlighted. Only in Study mode. This is genuinely useful for scholars tracking how the translation evolves.

The emotional frame: this is not "the Bible keeps changing" but "scholarship never stops, and neither does this translation." Like a living Wikipedia article that gets more accurate over time, not less stable.

The anxiety mitigation: confidence scores that are *rising* over time. As more scholars review, as more evidence is weighed, confidence generally increases. The living document converges on truth — it doesn't drift.

## 7. Psychology of Reading Angle

Cognitive load is the enemy. The reader must manage information density with surgical precision.

**Always visible** (Read mode):
- Verse text (primary)
- Verse numbers (secondary, muted)
- Section headings (structural)
- Reading progress bar (ambient, 2px)
- Mode switcher (persistent but small)

**Visible on hover** (Read mode):
- Word underlines (indicating annotations exist)
- Verse action buttons (copy, share, highlight)

**Visible on click/tap**:
- Footnote panel (slides up from bottom)
- Float toolbar (verse actions)

**Visible only in Study mode**:
- All word underlines (always visible)
- Confidence colors on words
- Change indicators
- Interlinear Greek (if implemented)
- Sidebar annotations count

**Never visible in Lectio mode**:
- Everything except the focused verse and navigation

Progressive disclosure layers:
1. **Surface**: beautiful text (Read mode default)
2. **Texture**: underlines and hints that depth exists (hover/Study mode)
3. **Depth**: full annotation panel (click)
4. **Abyss**: manuscript evidence, variant apparatus, critique threads (scroll within panel)

Each layer must feel like a natural deepening, not a mode switch. The reader descends into the text at their own pace.

Cognitive load management: the footnote panel is a **bottom sheet**, not a sidebar or modal. This keeps the verse text visible above while the apparatus unfolds below. The reader's eyes stay anchored on the text they're studying. The panel is the footnote — literally at the foot of the text.

## 8. Three User Types Angle

**Casual reader** (60% of users): Opens the app, reads John 1, maybe taps a word or two, shares a verse. Needs: beautiful typography, zero friction, mobile-optimized, shareable output. Must never feel overwhelmed. Read mode is their home.

**Serious student** (30% of users): Seminary student, Bible study leader, curious layperson going deeper. Needs: Study mode, full annotations, Greek/Hebrew, cross-references, AI assistant for questions. Must feel like a significant upgrade from free tools (Blue Letter Bible, Bible Hub) without Logos's price tag. Study mode is their home.

**Scholar/contributor** (10% of users): NT professor, textual critic, translator. Needs: variant apparatus, manuscript evidence, critique threads, the ability to see and potentially contribute to translation decisions. Must feel like a credible scholarly tool, not a toy. They live in Study mode with the footnote panel perpetually open.

**One interface, three depths** — not three separate products. The mode switcher (Read/Study/Lectio) is the primary differentiator, but within each mode, progressive disclosure serves all three types. A casual reader in Study mode can still just tap one word and learn something without being overwhelmed by the full apparatus.

The key constraint: **nothing in Study mode should make Read mode worse**. The annotations exist beneath the surface, but Read mode is pristine. No visual noise from the scholarly layer bleeds through unless the reader asks for it.

## 9. Mobile-First Angle

At 375px, the three-column desktop layout collapses to a single column with overlays.

Mobile architecture:
- **Sidebars become drawers**: swipe-left for TOC (SidebarLeft), swipe-right for stats/AI (SidebarRight). Or hamburger menus. The sidebars are not visible by default on mobile.
- **Footnote panel becomes a bottom sheet**: slides up from the bottom, covering ~60% of the viewport. Swipe down to dismiss. This is the primary interaction surface on mobile.
- **Float toolbar**: stays at the bottom but becomes more compact. Fewer buttons visible, overflow menu for rest.
- **Mode switcher**: fixed at the top, always accessible. On mobile, this is the primary navigation paradigm.
- **Font size**: base 18px on mobile (vs 20px desktop). Line height 1.7. Generous margins (24px).
- **Verse tap targets**: the entire verse text area is tappable for selection, not just individual words. On mobile, tap a verse first to select it (showing float toolbar), then tap individual annotated words within.
- **Two-tap interaction**: First tap selects the verse (shows toolbar). Second tap on an annotated word opens the footnote panel. This prevents accidental panel opens while scrolling.

The critical mobile insight: **scrolling is the primary navigation on mobile, not clicking**. The reader should be scrollable with momentum. The footnote panel should be scrollable independently. No scroll-jacking, no custom scroll behaviors that fight the platform.

Touch targets: minimum 44px for all interactive elements. Annotated words in the text should have expanded hit areas via padding.

## 10. Platform/API Angle

URL structure: `/read/john/1` — clean, bookmarkable, shareable. Every chapter is a page. Every verse is addressable: `/read/john/1#v14` scrolls to and highlights verse 14.

API design:
- `GET /api/verse/john-1-14` — returns the full Verse object with all annotations
- `GET /api/chapter/john/1` — returns the full Chapter object
- `POST /api/ask` — streaming AI response about the text

The data model IS the API. The TypeScript types in `tov.ts` define both the internal state and the API response shape. No translation layer needed — the Verse object that renders on screen is the same shape that the API returns.

Permalink philosophy: every meaningful piece of content has a URL. A verse, a word annotation, a critique thread, a scholar note — all addressable. The reader is a UI for browsing a structured dataset, and the dataset is the product.

Embed potential: a verse card can be embedded anywhere with an iframe or web component. `<tov-verse ref="john-1-14" />` renders a beautiful, interactive verse card with annotation access. This is how TOV spreads.

---

## 11. Accessibility Angle (not listed — critical omission)

A Bible reader that isn't accessible is a Bible reader that excludes people from Scripture. This is a non-negotiable.

- **Screen reader support**: every annotated word must have an `aria-label` describing what the annotation contains. The footnote panel must be announced. Mode switches must be communicated.
- **Keyboard navigation**: Tab through verses, Enter to select, Tab through annotated words within a selected verse, Enter to open annotation, Escape to close.
- **Color independence**: confidence levels must not rely solely on color. The confidence bar has both color AND percentage text. Word underline styles differ (dotted/solid/dashed) not just colors.
- **Reduced motion**: respect `prefers-reduced-motion`. Disable Framer Motion animations. The footnote panel appears instantly instead of sliding.
- **Font scaling**: the entire reader must respect browser font size settings. Use `rem` units anchored to a base that respects user preferences.
- **Focus indicators**: visible, high-contrast focus rings on all interactive elements. Gold outline matching the brand.

## 12. Performance/Resilience Angle (not listed — critical for adoption)

A Bible reader that takes 3 seconds to load loses the pastor preparing his Sunday sermon at 11pm Saturday.

- **Static generation**: John 1 data is a static import. No API call needed for initial render. The page is server-rendered with the full chapter.
- **Code splitting**: the footnote panel, AI box, and search overlay are lazy-loaded. They don't exist in the initial bundle.
- **Font loading**: `font-display: swap` for all Google Fonts. The page renders immediately with Georgia/system-ui fallbacks, then swaps to Instrument Serif when loaded. No FOIT (flash of invisible text).
- **Bundle size discipline**: Framer Motion is the heaviest dependency (~30kb gzipped). Zustand is tiny (~1kb). No other heavy dependencies. Total JS budget: under 100kb gzipped for initial load.
- **Offline capability**: service worker caches the current chapter. If you've read John 1 online, you can read it offline. The data is the text — it's small.

## 13. Internationalization/Future-Proofing Angle (not listed — matters for architecture)

TOV starts in English, but the data model must not assume English.

- The `SourceLanguage` type already handles Greek/Hebrew/Aramaic.
- The `Verse` type should include a `language` field for the translation language (defaulting to 'en').
- The UI text (labels, buttons, mode names) should be in a constants file, not hardcoded in JSX. This isn't full i18n — it's just not making i18n impossible later.
- RTL support: Hebrew text in annotations must render RTL. The CSS must handle bidirectional text in the footnote panel.
- The font stack should include fallbacks for non-Latin scripts: Hebrew (SBL Hebrew, Ezra SIL) and Greek (SBL Greek) in the annotation panels.

---

## What I'd Push Back On

### 1. "Do not use Tailwind for colors, typography, or spacing inside the reader"
I understand the instinct — the reader's design system should be self-contained and not coupled to Tailwind's utility classes. But I'd push back slightly: Tailwind should still be used for **layout** (flex, grid, responsive breakpoints, positioning) inside the reader, while CSS custom properties handle the aesthetic layer (colors, type, spacing). A hard ban on Tailwind inside the reader means re-implementing responsive utilities in vanilla CSS, which is wasted effort. My approach: CSS custom properties for the design language, Tailwind for structural layout. Tailwind's `@apply` is never used — we use the utilities directly for layout concerns and custom properties for everything that makes the reader *look and feel* like TOV.

### 2. Three reading modes might be two too many at launch
Read mode and Study mode have clear, distinct user needs. Lectio mode is beautiful but niche. I'd argue for launching with Read and Study, and shipping Lectio as a v1.1 feature. However, since the brief asks for it explicitly and it's a strong differentiator, I'll build it — but I'd flag that the mode switcher UX needs to clearly communicate what each mode does, or casual users will be confused by three options. I'll implement all three but make Read the overwhelming default.

### 3. The AI Ask Box is powerful but risky
An AI that answers questions about Scripture will inevitably say something a theologian disagrees with. The system prompt constrains it to "scholar, not pastor" — good. But I'd add: (a) a visible disclaimer: "AI responses are scholarly analysis, not doctrinal authority," (b) the AI should cite TOV's own annotations when possible, grounding responses in the translation's own scholarly apparatus rather than generating freeform theology, and (c) rate limiting to prevent abuse. I'll implement the scholarly system prompt as specified but add the disclaimer.

### 4. 18-25 annotations across 51 verses is conservative
John 1 is one of the most theologically dense chapters in the NT. The brief specifies 18-25 annotations but provides 17 detailed ones already. I think the right number is closer to 22-28 — there are genuine scholarly points in verses not covered (v9's "true light," v12's "right/authority," v16's "grace upon grace," v23's Isaiah quotation, v45's "Moses wrote about") that deserve annotation. I'll aim for the upper range of what's substantive without decorating.

### 5. The font choice needs a fallback plan
Instrument Serif is beautiful but relatively new. If Google Fonts CDN is slow or blocked (common in China, parts of Africa — exactly where missionaries need this), the fallback to Georgia must be graceful. I'll ensure the CSS is designed so Georgia rendering is *good*, not just acceptable. The line-height, letter-spacing, and margins should be tuned for Georgia as well as Instrument Serif. The font is an enhancement, not a requirement.

### 6. Zustand over URL state for verse selection
The brief puts `selectedVerse` in Zustand. I'd argue the selected verse should be in the URL hash (`#v14`) so it's bookmarkable and shareable. Zustand can sync with the URL, but the URL should be the source of truth for verse selection. I'll implement URL-synced verse selection with Zustand as the reactive layer.
