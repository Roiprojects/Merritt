'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import TopHeader from './components/TopHeader';
import NetworkGraphic from './components/NetworkGraphic';

export default function HomePage() {
  const [leftMenuOpen, setLeftMenuOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('menu') === 'open') {
      setLeftMenuOpen(true);
      window.dispatchEvent(
        new CustomEvent('merritt-menu-sync', { detail: { open: true } })
      );
    }

    const handleToggle = (e) => {
      if (typeof e.detail?.open === 'boolean') {
        setLeftMenuOpen(e.detail.open);
      } else {
        setLeftMenuOpen((prev) => !prev);
      }
    };

    window.addEventListener('merritt-menu-toggle', handleToggle);
    return () => window.removeEventListener('merritt-menu-toggle', handleToggle);
  }, []);

  const toggleLeftMenu = () => {
    const next = !leftMenuOpen;
    setLeftMenuOpen(next);
    window.dispatchEvent(
      new CustomEvent('merritt-menu-sync', { detail: { open: next } })
    );
  };

  return (
    <>
      <TopHeader />

      <main>
        {/* ====================================================================
            SLIDE 1: HERO WITH LEFT VERTICAL NAVBAR
            ==================================================================== */}
        <section className="hero-section" id="home">
          <div className="hero-main-grid">
            {/* Exact Left Vertical Navbar as in Slide 1 */}
            <aside
              className={`left-vertical-navbar ${
                leftMenuOpen ? 'dropdown-open' : ''
              }`}
              aria-label="Solutions Left Navigation"
            >
              <button
                type="button"
                className="left-nav-header"
                onClick={toggleLeftMenu}
                aria-expanded={leftMenuOpen}
              >
                <div>TRAILBLAZER TRACKS</div>
              </button>
              <div
                className={`left-nav-dropdown ${leftMenuOpen ? 'open' : ''}`}
              >
                <ul className="left-nav-list">
                  <li>
                    <Link href="/engineering-services">
                      Engineering Services
                    </Link>
                  </li>
                  <li>
                    <Link href="/engineering-staffing">
                      Engineering Staffing
                    </Link>
                  </li>
                  <li>
                    <Link href="/product-engineering">
                      Product Engineering
                    </Link>
                  </li>
                  <li>
                    <a href="#our-solutions">Manufacturing Solutions</a>
                  </li>
                  <li>
                    <a href="#product-design-development">Material Handling</a>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Right Headline */}
            <div className="hero-headline-box">
              <h1 className="hero-headline">Be a trailblazer</h1>
            </div>
          </div>

          {/* Bottom Hero Copy */}
          <div className="hero-bottom-tagline">
            <p>
              We don&apos;t just provide engineering services. We partner with
              Trailblazers to turn ambitious ideas into exceptional engineering
              outcomes.
            </p>
          </div>
        </section>

        {/* ====================================================================
            SLIDE 2: WHO ARE WE — A GLOBAL ENGINEERING SOLUTIONS COMPANY
            ==================================================================== */}
        <section className="slide-who-we-are" id="who-we-are">
          <div className="who-top-label reveal">Who we are</div>

          <div className="who-center-content">
            <h2 className="who-serif-heading reveal reveal-delay-1">
              A global engineering
              <br />
              solutions company
            </h2>
            <div className="who-right-description reveal reveal-delay-2">
              <p>
                We bring engineering depth, practical thinking and a
                collaborative mindset to the products and systems that shape
                tomorrow.
              </p>
            </div>
          </div>

          <div className="who-bottom-tagline reveal reveal-delay-3">
            Creating exceptional engineering experiences
          </div>
        </section>

        {/* ====================================================================
            SLIDE 3: OUR SOLUTIONS — DEEP ENGINEERING EXPERTISE
            ==================================================================== */}
        <section className="slide-solutions" id="our-solutions">
          <div className="section-eyebrow reveal">Our solutions</div>
          <h2 className="section-main-title reveal reveal-delay-1">
            Deep engineering expertise
            <br />
            and end-to-end capability.
          </h2>
          <p className="section-subtitle reveal reveal-delay-2">
            Skillful end-to-end product engineering and engineering services
            that deliver exceptional experiences for our clients and their
            customers.
          </p>

          <div className="solutions-middle-layout">
            {/* 9 Numbered Solution Pills (3x3 Grid) */}
            <div className="solutions-pills-grid">
              <div className="solution-pill reveal">
                <span className="pill-number">01</span>
                <span className="pill-label">
                  Mechanical
                  <br />
                  Products
                </span>
                <span className="pill-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </span>
              </div>
              <div className="solution-pill reveal reveal-delay-1">
                <span className="pill-number">02</span>
                <span className="pill-label">
                  Engineering
                  <br />
                  services
                </span>
                <span className="pill-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 14a8 8 0 0 1 16 0" />
                    <path d="M2 14h20" />
                    <path d="M12 6v4" />
                    <path d="M6 14v2a6 6 0 0 0 12 0v-2" />
                  </svg>
                </span>
              </div>
              <div className="solution-pill reveal reveal-delay-2">
                <span className="pill-number">03</span>
                <span className="pill-label">
                  Material
                  <br />
                  Handling
                </span>
                <span className="pill-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 4v14h7" />
                    <path d="M14 14h5v-4h-5" />
                    <path d="M4 17h7v-5l-2-4H5v9z" />
                    <circle cx="5.5" cy="18.5" r="1.5" />
                    <circle cx="11" cy="18.5" r="1.5" />
                  </svg>
                </span>
              </div>

              <div className="solution-pill reveal">
                <span className="pill-number">04</span>
                <span className="pill-label">
                  CAD / CAE
                  <br />
                  services
                </span>
                <span className="pill-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                    <path d="M12 6.5l4 2.2v4.6L12 15.5l-4-2.2V8.7l4-2.2z" />
                    <path d="M12 6.5v9M8 8.7l4 2.3 4-2.3" />
                  </svg>
                </span>
              </div>
              <div className="solution-pill reveal reveal-delay-1">
                <span className="pill-number">05</span>
                <span className="pill-label">
                  Structural
                  <br />
                  Engineering
                </span>
                <span className="pill-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 18h20" />
                    <path d="M4 18V11l4-4h8l4 4v7" />
                    <path d="M4 11h16M8 7l4 4 4-4M8 18l4-7 4 7" />
                  </svg>
                </span>
              </div>
              <div className="solution-pill reveal reveal-delay-2">
                <span className="pill-number">06</span>
                <span className="pill-label">
                  Sourcing
                  <br />
                  solutions
                </span>
                <span className="pill-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l4 2.3v4.4L12 12 8 9.7V5.3L12 3z" />
                    <path d="M7.5 12l4 2.3v4.4L7.5 21l-4-2.3v-4.4L7.5 12z" />
                    <path d="M16.5 12l4 2.3v4.4L16.5 21l-4-2.3v-4.4l4-2.3z" />
                  </svg>
                </span>
              </div>

              <div className="solution-pill reveal">
                <span className="pill-number">07</span>
                <span className="pill-label">
                  Embedded
                  <br />
                  Systems
                </span>
                <span className="pill-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="6" y="6" width="12" height="12" rx="2" />
                    <rect x="9.5" y="9.5" width="5" height="5" />
                    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
                  </svg>
                </span>
              </div>
              <div className="solution-pill reveal reveal-delay-1">
                <span className="pill-number">08</span>
                <span className="pill-label">
                  AI &amp;
                  <br />
                  Deep Learning
                </span>
                <span className="pill-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="6" y="6" width="12" height="12" rx="2" />
                    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
                    <text x="12" y="14.2" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="currentColor" stroke="none">AI</text>
                  </svg>
                </span>
              </div>
              <div className="solution-pill reveal reveal-delay-2">
                <span className="pill-number">09</span>
                <span className="pill-label">
                  IoT
                  <br />
                  Image processing
                </span>
                <span className="pill-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8l13-3 3 6-13 3-3-6z" />
                    <path d="M18 9l3 2" />
                    <path d="M6 13v5H3" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* Right Merritt Gears/Brain/Circuit Illustration (full right-side cover) */}
          <div className="solutions-illustration reveal reveal-delay-2">
            <img
              src="/assets/solutions-brain-glow.png"
              alt="Merritt Innovative Engineering Solutions"
            />
          </div>

          {/* Dark Navy Bottom Banner (#071D43) */}
          <div className="solutions-stats-banner reveal">
            <div className="banner-stat-item">
              <span className="banner-stat-highlight">Deep</span>
              <span className="banner-stat-text">
                engineering domain knowledge
              </span>
            </div>
            <div className="banner-stat-item">
              <span className="banner-stat-highlight">&gt;15</span>
              <span className="banner-stat-text">
                decades of product engineering experience
              </span>
            </div>
            <div className="banner-stat-item">
              <span className="banner-stat-highlight">&gt;35</span>
              <span className="banner-stat-text">
                proto ecosystem partnerships
              </span>
            </div>
            <div className="banner-stat-item">
              <span className="banner-stat-highlight">&gt;160</span>
              <span className="banner-stat-text">products engineered</span>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SLIDE 4: HOW WE WORK — OUR WORK. OUR PROMISE OF VALUE.
            ==================================================================== */}
        <section className="slide-how-we-work" id="how-we-work">
          <div
            className="section-eyebrow reveal"
            style={{ color: '#1C5BBE' }}
          >
            How we work
          </div>
          <h2
            className="section-main-title reveal reveal-delay-1"
            style={{ color: '#17263A' }}
          >
            Our work. Our promise of value.
          </h2>
          <p
            className="section-subtitle reveal reveal-delay-2"
            style={{ color: '#1E2D40' }}
          >
            Deep domain knowledge meets a function-first engineering mindset. We
            work collaboratively, continuously improve and build reliable,
            high-performance products.
          </p>

          <div className="pillars-grid">
            {/* Pillar 1: QUALITY */}
            <article className="pillar-card pillar-quality reveal">
              <div className="pillar-top-bar"></div>
              <div className="pillar-tag">QUALITY</div>
              <h3 className="pillar-heading">Build quality into every stage</h3>
              <ul className="pillar-list">
                <li>Design for durability, assembly and maintenance</li>
                <li>Adherence to delivery processes</li>
                <li>Structured change management</li>
              </ul>
            </article>

            {/* Pillar 2: COST */}
            <article className="pillar-card pillar-cost reveal reveal-delay-1">
              <div className="pillar-top-bar"></div>
              <div className="pillar-tag">COST</div>
              <h3 className="pillar-heading">Engineer for value</h3>
              <ul className="pillar-list">
                <li>Design to cost and parts commonality</li>
                <li>Modular designs and material alternatives</li>
                <li>Resource and infrastructure optimization</li>
              </ul>
            </article>

            {/* Pillar 3: VELOCITY */}
            <article className="pillar-card pillar-velocity reveal reveal-delay-2">
              <div className="pillar-top-bar"></div>
              <div className="pillar-tag">VELOCITY</div>
              <h3 className="pillar-heading">
                Build capacity at the right pace
              </h3>
              <ul className="pillar-list">
                <li>Team rightsizing and talent ramp-up</li>
                <li>Reskilling and upskilling</li>
                <li>Domain experts and consultants on demand</li>
              </ul>
            </article>

            {/* Pillar 4: INNOVATION */}
            <article className="pillar-card pillar-innovation reveal reveal-delay-3">
              <div className="pillar-top-bar"></div>
              <div className="pillar-tag">INNOVATION</div>
              <h3 className="pillar-heading">Make better things possible</h3>
              <ul className="pillar-list">
                <li>Design optimization and sustainable design</li>
                <li>IoT and alternative materials</li>
                <li>Process innovation and human-centred ergonomics</li>
              </ul>
            </article>
          </div>
        </section>

        {/* ====================================================================
            SLIDE 5: ENGINEERING OUTCOMES THAT MOVE BUSINESS FORWARD
            ==================================================================== */}
        <section className="slide-outcomes" id="engineering-outcomes">
          <h2 className="outcomes-title reveal">
            Engineering outcomes that move business forward
          </h2>
          <p className="outcomes-subtitle reveal reveal-delay-1">
            A track record of measurable impact across product development and
            engineering services.
          </p>

          <div className="outcomes-metrics-layout">
            {/* Left 2x2 Architectural KPI Grid over Hand & Gears */}
            <div className="outcomes-left-grid">
              <div className="outcome-stat-block reveal">
                <div className="outcome-big-num">&gt;160</div>
                <div className="outcome-desc">
                  New products
                  <br />
                  engineered
                </div>
              </div>

              <div className="outcome-stat-block reveal reveal-delay-1">
                <div className="outcome-big-num">38% - 40%</div>
                <div className="outcome-desc">
                  Average product R&amp;D
                  <br />
                  cost savings
                </div>
              </div>

              <div className="outcome-stat-block reveal reveal-delay-1">
                <div className="outcome-big-num">&gt;50</div>
                <div className="outcome-desc">
                  Proto machines
                  <br />
                  built
                </div>
              </div>

              <div className="outcome-stat-block reveal reveal-delay-2">
                <div className="outcome-big-num">&gt;45%</div>
                <div className="outcome-desc">
                  TCO savings in engineering services
                  <br />
                  for global clients
                </div>
              </div>
            </div>

            {/* Right Unified Spotlight Card: 87 engineers & 57 days side by side */}
            <div className="outcomes-spotlight-card reveal reveal-delay-2">
              <div className="spotlight-eyebrow">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>TALENT VELOCITY</span>
              </div>
              <div className="spotlight-stats-row">
                <div className="spotlight-stat-group">
                  <div className="outcome-big-num">
                    87 <span className="spotlight-num-unit">engineers</span>
                  </div>
                  <div className="outcome-desc">
                    Hired &amp; mobilized
                  </div>
                </div>
                <div className="spotlight-divider"></div>
                <div className="spotlight-stat-group">
                  <div className="outcome-big-num">57 days</div>
                  <div className="outcome-desc">
                    Record time for
                    <br />
                    single project
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hand & Wireframe Gears Background Graphic from Slide 5 */}
          <img
            src="/assets/image7.png"
            alt="Engineering Gears"
            className="outcomes-bg-art"
          />
        </section>

        {/* ====================================================================
            SLIDE 6: LEADERSHIP BUILT ON ENGINEERING SCALE
            ==================================================================== */}
        <section className="slide-leadership" id="leadership">
          <div className="leadership-header">
            <h2 className="leadership-title reveal">
              Leadership built on engineering scale
            </h2>
            <p className="leadership-subtitle reveal reveal-delay-1">
              A leadership team with experience building, scaling and managing
              global engineering operations.
            </p>
          </div>

          <div className="leadership-body-grid">
            {/* Left Column: Target Icon + Exclusive focus + Brain Illustration */}
            <div className="leadership-left-col reveal">
              <div className="exclusive-focus-box">
                <img
                  src="/assets/target-focus.png?v=3"
                  alt="Focus Icon"
                  className="exclusive-focus-icon"
                />
                <div className="exclusive-focus-text">
                  Exclusive focus in
                  <br />
                  Product Engineering
                </div>
              </div>
              <img
                src="/assets/image9.png?v=3"
                alt="Engineering Leadership Profile"
                className="leadership-brain-img"
              />
            </div>

            {/* Center Column: 4 Key Scale Metrics (2x2 Grid) */}
            <div className="leadership-center-col">
              <div className="lead-stat-card reveal">
                <div className="lead-stat-num">&gt;4750</div>
                <div className="lead-stat-label">
                  Built scaled global
                  <br />
                  engineering centers with over 4750 engineers
                </div>
              </div>

              <div className="lead-stat-card reveal reveal-delay-1">
                <div className="lead-stat-num">&gt;200</div>
                <div className="lead-stat-label">
                  Team of core R&amp;D engineers managed by
                  <br />
                  Head of Engineering
                </div>
              </div>

              <div className="lead-stat-card reveal reveal-delay-2">
                <div className="lead-stat-num">8</div>
                <div className="lead-stat-label">
                  Involved in 7 mergers/acquisitions &amp; 1 JV with over 1100
                  engineers
                </div>
              </div>

              <div className="lead-stat-card reveal reveal-delay-3">
                <div className="lead-stat-num">&gt;100</div>
                <div className="lead-stat-label">
                  Industrial products manufactured by
                  <br />
                  Head of Manufacturing
                </div>
              </div>
            </div>

            {/* Right Light-Blue Panel (image8.png) + >$1.5bn, >26 & 9 */}
            <div className="leadership-right-panel reveal reveal-delay-2">
              <div className="lead-stat-card">
                <div className="lead-stat-num">&gt;$1.5bn</div>
                <div className="lead-stat-label">
                  Quality services delivered to clients (lifetime)
                </div>
              </div>

              <div className="lead-stat-card">
                <div className="lead-stat-num">&gt;26</div>
                <div className="lead-stat-label">
                  Large client engineering centers established in 7 geographies
                </div>
              </div>

              <div className="lead-stat-card">
                <div className="lead-stat-num">9</div>
                <div className="lead-stat-label">
                  Vertical sectors
                  <br />
                  served
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SLIDE 7: COMMITTED TO QUALITY AND LEARNING
            ==================================================================== */}
        <section className="slide-quality" id="quality-and-learning">
          <h2 className="quality-top-heading reveal">
            Committed to Quality and Learning
          </h2>

          <div className="quality-main-grid">
            {/* Left Side: Quality Policy Box + ISO Badges */}
            <div>
              <div className="quality-policy-box reveal">
                <div className="quality-policy-label">QUALITY POLICY</div>
                <p className="quality-policy-text">
                  We are committed to providing the highest quality engineering
                  solutions to meet our customers’ expectations. Our staff at
                  every level sees this as a core responsibility and ensures all
                  their work is in line with this commitment.
                </p>
                <div className="quality-divider"></div>
                <div className="quality-signatories">
                  <div>
                    <div className="signatory-name">Kumar Mahalingaiah</div>
                    <div className="signatory-role">
                      Managing Director  ·  Merritt Innovative Solutions India
                      Pvt Ltd
                    </div>
                  </div>
                  <div>
                    <div className="signatory-name">Kalidas Surapaneni</div>
                    <div className="signatory-role">
                      CEO  ·  Concur Engineering Solutions LLC
                    </div>
                  </div>
                </div>
              </div>

              <div className="urs-badges-row reveal reveal-delay-1">
                <img
                  src="/assets/image12.jpg"
                  alt="URS ISO 27001 UKAS Management Systems"
                  className="urs-badge-img"
                />
                <img
                  src="/assets/image13.png"
                  alt="URS ISO 9001 UKAS Management Systems"
                  className="urs-badge-img"
                />
              </div>
            </div>

            {/* Right Side: Certifications & Processes + Metallic Q + List */}
            <div className="certifications-col reveal reveal-delay-2">
              <h3 className="certifications-heading">
                Certifications &amp; Processes
              </h3>
              <img
                src="/assets/image11.png?v=2"
                alt="Quality Q Emblem"
                className="metallic-q-img"
              />
              <ul className="certifications-list">
                <li>ISO 9001 and ISO 27000 certified</li>
                <li>Customer-specific product development process</li>
                <li>In-house product engineering and NPI processes</li>
                <li>Continuous Improvement: PDCA Cycles</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SLIDE 8: LET'S BUILD WHAT'S NEXT. (INDIA & USA)
            ==================================================================== */}
        <section className="slide-contact" id="connect-section">
          <h2 className="contact-main-title reveal">
            Let’s build what’s next.
          </h2>
          <p className="contact-subtitle reveal reveal-delay-1">
            Start a conversation with our teams in India and the United States.
          </p>

          <div className="contact-layout-grid">
            {/* Left Stack: India & USA Rounded Cards */}
            <div className="contact-cards-stack">
              {/* India Card */}
              <div className="office-card reveal">
                <div className="office-country">India</div>
                <div className="office-company">
                  Merritt Innovative Solutions India Pvt Ltd
                </div>
                <div className="office-address">
                  277, 4th Main Rd, Ganapathy Nagar,
                  <br />
                  Peenya Industrial Area Phase VI, Bengaluru, Karnataka 560 058
                </div>
                <div className="office-detail-row">
                  <span className="office-detail-label">EMAIL</span>
                  <span className="office-detail-value">
                    <a href="mailto:info@merritt.in">info@merritt.in</a>
                  </span>
                </div>
                <div className="office-detail-row">
                  <span className="office-detail-label">PHONE</span>
                  <span className="office-detail-value">
                    <a href="tel:+918050708080">+91 8050708080</a>
                  </span>
                </div>
              </div>

              {/* USA Card */}
              <div className="office-card reveal reveal-delay-1">
                <div className="office-country">USA</div>
                <div className="office-company">
                  Concur Engineering Solutions LLC
                </div>
                <div className="office-address">Nashua, NH 03062</div>
                <div className="office-detail-row">
                  <span className="office-detail-label">EMAIL</span>
                  <span className="office-detail-value">
                    <a href="mailto:kalidas.surapaneni@concurengineering.com">
                      kalidas.surapaneni@concurengineering.com
                    </a>
                  </span>
                </div>
                <div className="office-detail-row">
                  <span className="office-detail-label">PHONE</span>
                  <span className="office-detail-value">
                    <a href="tel:+16032332838">+1 603 233 2838</a>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Connected Ovals Network Graphic (Exact geometry from Slide 8) */}
            <div className="contact-network-graphic reveal reveal-delay-2">
              <NetworkGraphic />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
