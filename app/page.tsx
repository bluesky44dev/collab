export default function Home() {
  return (
    <div className="app">
      <header className="header">
        <a className="brand" href="#">
          <span className="brand-mark">JA</span>
          <span className="brand-name">Joshua Ace</span>
        </a>

        <span className="status">
          <span className="status-dot" aria-hidden="true" />
          Looking for people
        </span>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Let&apos;s Collaborate</p>
          <h1 className="hero-title">
            Let&apos;s build something amazing <em>Togetther</em>
          </h1>
          <p className="hero-sub">
            I&apos;m looking for motivated individuals in the US or UK to
            collaborate in the IT industry.
          </p>

          <div className="badges">
            <div className="badge">
              <span className="badge-icon c1">
                <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <span className="badge-text">
                <span>No Experience</span>
                <span>Required</span>
              </span>
            </div>
            <div className="badge">
              <span className="badge-icon c2">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                  <polyline points="16 7 22 7 22 13" />
                </svg>
              </span>
              <span className="badge-text">
                <span>High, Stable</span>
                <span>Income</span>
              </span>
            </div>
            <div className="badge">
              <span className="badge-icon c3">
                <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <span className="badge-text">
                <span>Support &amp;</span>
                <span>Guidance</span>
              </span>
            </div>
            <div className="badge">
              <span className="badge-icon c4">
                <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                </svg>
              </span>
              <span className="badge-text">
                <span>Grow Your</span>
                <span>Future</span>
              </span>
            </div>
          </div>

          <div className="hero-actions">
            <div className="hero-buttons">
              <a className="btn btn-gold" href="mailto:ethan.tan9944@gmail.com">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                Contact Me
              </a>
              <a
                className="btn btn-telegram"
                href="https://t.me/Yahweh44"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
                Contact via Telegram
              </a>
            </div>
            <span className="hero-divider" aria-hidden="true" />
            <p className="hero-tagline">
              <span>Let&apos;s start building</span>
              <span>your success story.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="columns">
        <div className="card">
          <h2 className="card-title">How We Work Together</h2>
          <ol className="steps">
            <li>
              <span className="step-icon s1">
                <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </span>
              <div>
                <p className="item-title">1. Get in Touch</p>
                <p className="item-desc">Contact me and tell me about you.</p>
              </div>
            </li>
            <li>
              <span className="step-icon s2">
                <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <div>
                <p className="item-title">2. Discuss &amp; Plan</p>
                <p className="item-desc">We discuss the opportunity and create a plan.</p>
              </div>
            </li>
            <li>
              <span className="step-icon s3">
                <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </span>
              <div>
                <p className="item-title">3. Collaborate</p>
                <p className="item-desc">Work together on real IT projects.</p>
              </div>
            </li>
            <li>
              <span className="step-icon s4">
                <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </span>
              <div>
                <p className="item-title">4. Earn &amp; Grow</p>
                <p className="item-desc">Earn a high, stable income and grow your future.</p>
              </div>
            </li>
          </ol>
        </div>

        <div className="card">
          <h2 className="card-title">What You&apos;ll Get</h2>
          <ul className="benefits">
            <li>
              <span className="benefit-icon i1">
                <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </span>
              <div>
                <p className="item-title">High, Stable Income</p>
                <p className="item-desc">Earn competitive and consistent income.</p>
              </div>
            </li>
            <li>
              <span className="benefit-icon i2">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                  <polyline points="16 7 22 7 22 13" />
                </svg>
              </span>
              <div>
                <p className="item-title">Flexible Work</p>
                <p className="item-desc">Work from anywhere, at your own pace.</p>
              </div>
            </li>
            <li>
              <span className="benefit-icon i3">
                <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </span>
              <div>
                <p className="item-title">No Experience Required</p>
                <p className="item-desc">Beginner friendly with full guidance.</p>
              </div>
            </li>
            <li>
              <span className="benefit-icon i4">
                <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </span>
              <div>
                <p className="item-title">Long Term Opportunity</p>
                <p className="item-desc">Build a secure and successful future.</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="card">
          <h2 className="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            About Me
          </h2>
          <p className="about-text">
            My name is Joshua Ace, and I am working as a software engineer at a
            startup company. But I need extra income, so I am looking for someone
            to collaborate with in the US or the UK. Are you interested in working
            in the IT industry? No experience is required. You can earn a high,
            stable income. If you are interested, please contact me.
          </p>
          <p className="reply-note">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            I typically reply within 24 hours.
          </p>
        </div>
      </section>
    </div>
  );
}
