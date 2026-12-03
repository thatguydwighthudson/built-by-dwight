import Image from 'next/image'
import Link from 'next/link'
import MuseSpaces from '@/components/MuseSpaces'

export default function HomePage() {
  return (
    <main>
      {/* ─── HERO ─────────────────────────────────────── */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <p className="eyebrow">Founder & Builder</p>
            <h1>
              Hi, I&apos;m <em>Dwight Hudson.</em>
            </h1>
            <p className="hero-desc">
              I build software that starts with how people actually feel — not just what they need to do. TPM at Meta by day. Founder of TalkCents by conviction. Dad of two, husband, and always working on something.
            </p>
            <div className="hero-cta">
              <a href="#contact" className="btn-primary">
                Let&apos;s connect
              </a>
              <a href="#apps" className="btn-ghost">
                See what I&apos;m building
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <Image
              src="/founder_pics/Dwight_Hand_Clasp.png"
              alt="Dwight Hudson"
              width={340}
              height={453}
              priority
            />
          </div>
        </div>
      </section>

      {/* ─── NOW ──────────────────────────────────────── */}
      <section className="now-bar">
        <div className="container">
          <div className="now-inner">
            <span className="now-dot" />
            <p>
              <strong>Currently building:</strong> TalkCents is live and growing — 50+ people on the waitlist. DinnerDeck and PRoof are in personal testing and open for others to try.
            </p>
          </div>
        </div>
      </section>

      {/* ─── APPS ─────────────────────────────────────── */}
      <section className="apps" id="apps">
        <div className="container">
          <p className="section-label">Projects</p>
          <h2 className="section-title">What I&apos;m building</h2>

          <div className="apps-grid">
            <a
              className="app-card featured"
              href="https://www.usetalkcents.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="app-card-top">
                <Image
                  className="app-icon"
                  src="/app_icons/TalkCents_Icon.png"
                  alt="TalkCents app icon"
                  width={44}
                  height={44}
                />
                <span className="status-badge live">Live</span>
              </div>
              <h3 className="app-name">TalkCents</h3>
              <p className="app-tagline">Financial wellness that starts with emotional safety — not spreadsheets.</p>
              <p className="app-detail">
                Built on the belief that how you feel about money matters as much as the math. Phase-based learning, AI coach Penny, and Plaid-connected insights.
              </p>
              <div className="app-tags">
                <span className="tag">Fintech</span>
                <span className="tag">Plaid</span>
                <span className="tag">AI coach</span>
                <span className="tag">Phase-based</span>
              </div>
              <div className="app-traction">
                <i className="ti ti-users" /> 50+ signups
              </div>
              <span className="app-link">
                usetalkcents.com <i className="ti ti-arrow-up-right" />
              </span>
            </a>

            <a
              className="app-card"
              href="https://dinner-deck.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="app-card-top">
                <Image
                  className="app-icon"
                  src="/app_icons/DinnerDeck_Icon.png"
                  alt="DinnerDeck app icon"
                  width={44}
                  height={44}
                />
                <span className="status-badge testing">Personal Testing — Try it</span>
              </div>
              <h3 className="app-name">DinnerDeck</h3>
              <p className="app-tagline">AI-powered family meal planning for the whole week.</p>
              <p className="app-detail">
                Started as a solution to the daily &quot;what&apos;s for dinner?&quot; problem. Week planner, recipe import, grocery list generation.
              </p>
              <div className="app-tags">
                <span className="tag">Family</span>
                <span className="tag">Meal planning</span>
                <span className="tag">Grocery lists</span>
              </div>
              <span className="app-link">
                dinner-deck.vercel.app <i className="ti ti-arrow-up-right" />
              </span>
            </a>

            <a
              className="app-card"
              href="https://pr-oof-workout-app.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="app-card-top">
                <Image
                  className="app-icon"
                  src="/app_icons/PRoof_icon.png"
                  alt="PRoof app icon"
                  width={44}
                  height={44}
                />
                <span className="status-badge testing">Personal Testing — Try it</span>
              </div>
              <h3 className="app-name">PRoof</h3>
              <p className="app-tagline">Personal workout tracker with progressive overload built in.</p>
              <p className="app-detail">
                Built because I needed something simple at the gym. PPL program seeding, PR tracking, and progressive overload logic.
              </p>
              <div className="app-tags">
                <span className="tag">Fitness</span>
                <span className="tag">PWA</span>
                <span className="tag">PPL program</span>
              </div>
              <span className="app-link">
                pr-oof-workout-app.vercel.app <i className="ti ti-arrow-up-right" />
              </span>
            </a>
          </div>
          <p className="apps-footnote">More apps in the pipeline. This page grows as I build.</p>
        </div>
      </section>

      <MuseSpaces />

      {/* ─── ABOUT ─────────────────────────────────────── */}
      <section className="about" id="about">
        <div className="container about-inner">
          <div className="about-photo-col">
            <Image
              src="/founder_pics/Dwight_Jean.png"
              alt="Dwight Hudson"
              className="about-photo"
              width={280}
              height={350}
            />
            <div className="about-quick">
              <div className="quick-item">
                <i className="ti ti-map-pin" />
                <span>Charlotte, NC</span>
              </div>
              <div className="quick-item">
                <i className="ti ti-briefcase" />
                <span>TPM at Meta</span>
              </div>
              <div className="quick-item">
                <i className="ti ti-heart" />
                <span>Husband & dad of two</span>
              </div>
              <div className="quick-item">
                <i className="ti ti-school" />
                <span>M.S. — NC A&T</span>
              </div>
            </div>
          </div>

          <div className="about-text-col">
            <p className="section-label">About</p>
            <h2 className="section-title">The person behind the builds</h2>

            <div className="about-body">
              <p>
                I have spent 15+ years building at the intersection of people and complex systems, from firmware at HP to aircraft software at GE to cross-functional programs at Meta. Some of my best leadership experience happened outside of tech entirely -- leading volunteers at a church in Grand Rapids taught me more about trust and emotional safety than any corporate role.
              </p>
              <p>
                I am a husband and dad of two, which shapes everything I build and why I build it. TalkCents, DinnerDeck, and PRoof all started as real problems in my real life.
              </p>
            </div>

            <a
              href="https://www.linkedin.com/in/dwight-hudson-ii/"
              target="_blank"
              rel="noopener noreferrer"
              className="linkedin-link"
            >
              <i className="ti ti-brand-linkedin" />
              Full experience on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* ─── HOW I BUILD ───────────────────────────────── */}
      <section className="how-i-build">
        <div className="container">
          <p className="section-label">How I build</p>
          <h2 className="section-title">Experience meets modern tooling</h2>
          <p className="how-desc">
            I have been writing software since 2007, from Perl and C# to React Native to full-stack Next.js. These days I use Claude and Cursor to move faster, but the engineering discipline and systems thinking come from 15 years of building things that actually had to work.
          </p>

          <div className="stack-grid">
            <div className="stack-col">
              <p className="stack-label">Current stack</p>
              <div className="stack-pills">
                <span className="pill">Next.js 14</span>
                <span className="pill">React</span>
                <span className="pill">TypeScript</span>
                <span className="pill">Drizzle ORM</span>
                <span className="pill">Neon PostgreSQL</span>
                <span className="pill">Vercel</span>
                <span className="pill">Claude API</span>
                <span className="pill">Plaid</span>
              </div>
            </div>
            <div className="stack-col">
              <p className="stack-label">Background in</p>
              <div className="stack-pills">
                <span className="pill muted">React Native</span>
                <span className="pill muted">C#</span>
                <span className="pill muted">MongoDB</span>
                <span className="pill muted">Python</span>
                <span className="pill muted">Perl</span>
                <span className="pill muted">SQL</span>
                <span className="pill muted">Agile / Scrum</span>
              </div>
            </div>
            <div className="stack-col">
              <p className="stack-label">AI-assisted with</p>
              <div className="stack-pills">
                <span className="pill accent">Claude</span>
                <span className="pill accent">Cursor</span>
                <span className="pill accent">Claude Code</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ───────────────────────────────────── */}
      <section className="contact" id="contact">
        <div className="container">
          <p className="section-label">Get in touch</p>
          <h2 className="section-title">Let&apos;s talk</h2>
          <p className="contact-desc">
            Whether you&apos;re curious about TalkCents, want to give feedback on one of the apps, or just want to connect — I&apos;m genuinely open to a good conversation.
          </p>

          <div className="contact-grid">
            <a href="mailto:dwight@usetalkcents.com" className="contact-card">
              <i className="ti ti-mail" />
              <div>
                <p className="contact-label">Email</p>
                <p className="contact-value">dwight@usetalkcents.com</p>
              </div>
            </a>

            <Link href="/book" className="contact-card">
              <i className="ti ti-calendar" />
              <div>
                <p className="contact-label">Schedule a call</p>
                <p className="contact-value">Book a call</p>
              </div>
            </Link>

            <a
              href="https://www.linkedin.com/in/dwight-hudson-ii/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <i className="ti ti-brand-linkedin" />
              <div>
                <p className="contact-label">LinkedIn</p>
                <p className="contact-value">dwight-hudson-ii</p>
              </div>
            </a>

            <a
              href="https://www.threads.net/@that_guy_dwight"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <i className="ti ti-at" />
              <div>
                <p className="contact-label">Threads</p>
                <p className="contact-value">@that_guy_dwight</p>
              </div>
            </a>

            <Link href="/book" className="contact-card consulting-card">
              <i className="ti ti-briefcase" />
              <div>
                <p className="contact-label">Open to consulting</p>
                <p className="contact-value">Book a call</p>
              </div>
            </Link>
          </div>

          <div className="talkcents-socials">
            <p className="socials-label">Follow TalkCents</p>
            <div className="socials-row">
              <a
                href="https://www.instagram.com/usetalkcents/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="ti ti-brand-instagram" />
              </a>
              <a
                href="https://www.tiktok.com/@usetalkcents"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
              >
                <i className="ti ti-brand-tiktok" />
              </a>
              <a
                href="https://www.youtube.com/@UseTalkCents/shorts"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <i className="ti ti-brand-youtube" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61585972396819"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <i className="ti ti-brand-facebook" />
              </a>
              <a
                href="https://www.linkedin.com/company/talkcents-app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="ti ti-brand-linkedin" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ────────────────────────────────────── */}
      <footer className="footer">
        <div className="container footer-inner">
          <p className="footer-name">Dwight Hudson</p>
          <p className="footer-note">
            All three apps built by one person, for real problems. No VC funding. No team. Just a builder who keeps shipping.
          </p>
          <p className="footer-copy">© 2025 Dwight Hudson · builtbydwight.com</p>
        </div>
      </footer>
    </main>
  )
}
