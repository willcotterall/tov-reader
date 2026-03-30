export default function LandingFooter() {
  return (
    <footer className="landing-footer">
      <div className="landing-footer__inner">
        <p className="landing-footer__statement">
          Every verse, every annotation, every scholarly note — available for
          anyone to read, question, and improve.
        </p>
        <hr className="landing-footer__divider" />
        <nav className="landing-footer__links">
          <a href="/read/john/1" className="landing-footer__link">
            Read John 1
          </a>
          <a href="/journey" className="landing-footer__link">
            The Journey
          </a>
          <a
            href="https://github.com"
            className="landing-footer__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>
        <p className="landing-footer__version">
          TOV v0.6.0 &middot; John 1 Proof of Concept
        </p>
      </div>
    </footer>
  )
}
