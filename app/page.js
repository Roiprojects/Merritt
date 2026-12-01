'use client';

import { useState, useEffect } from 'react';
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
                <div>MENU</div>
                <div>OUR SOLUTIONS</div>
              </button>
              <div
                className={`left-nav-dropdown ${leftMenuOpen ? 'open' : ''}`}
              >
                <ul className="left-nav-list">
                  <li>
                    <a href="#engineering-services-offerings">
                      Engineering Services
                    </a>
                  </li>
                  <li>
                    <a href="#how-we-work">Engineering Staffing</a>
                  </li>
                  <li>
                    <a href="#product-design-development">
                      Product Engineering
                    </a>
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
          <div className="who-top-label reveal">Who are we</div>

          <div className="who-center-content">
            <h2 className="who-serif-heading reveal reveal-delay-1">
              A Global
              <br />
              Engineering solutions
              <br />
              Company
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
            Creating Exceptional Engineering Experiences
          </div>
        </section>

        {/* ====================================================================
            SLIDE 3: OUR SOLUTIONS — DEEP ENGINEERING EXPERTISE
            ==================================================================== */}
        <section className="slide-solutions" id="our-solutions">
          {/* Subtle 3D Flowing Wave Ribbons in Background */}
          <div className="solutions-wave-layer" aria-hidden="true">
            <svg
              className="solutions-wave-svg"
              viewBox="0 0 1440 520"
              fill="none"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                className="wave-ribbon wave-ribbon-1"
                d="M-80 390 C 260 270, 560 470, 920 260 C 1180 110, 1340 160, 1520 60 L 1520 210 C 1320 300, 1140 240, 880 390 C 540 580, 240 380, -80 490 Z"
              />
              <path
                className="wave-ribbon wave-ribbon-2"
                d="M-80 430 C 300 310, 620 490, 980 280 C 1220 140, 1360 190, 1520 100 L 1520 260 C 1340 340, 1180 290, 920 430 C 580 610, 280 420, -80 520 Z"
              />
              <path
                className="wave-ribbon wave-ribbon-3"
                d="M220 480 C 520 340, 780 430, 1080 230 C 1280 95, 1400 130, 1540 40"
              />
            </svg>
          </div>

          <div className="section-eyebrow reveal">OUR SOLUTIONS</div>
          <h2 className="section-main-title reveal reveal-delay-1">
            Deep engineering expertise. End-to-end capability.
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
              </div>
              <div className="solution-pill reveal reveal-delay-1">
                <span className="pill-number">02</span>
                <span className="pill-label">
                  Engineering
                  <br />
                  services
                </span>
              </div>
              <div className="solution-pill reveal reveal-delay-2">
                <span className="pill-number">03</span>
                <span className="pill-label">
                  Material
                  <br />
                  Handling
                </span>
              </div>

              <div className="solution-pill reveal">
                <span className="pill-number">04</span>
                <span className="pill-label">
                  CAD / CAE
                  <br />
                  services
                </span>
              </div>
              <div className="solution-pill reveal reveal-delay-1">
                <span className="pill-number">05</span>
                <span className="pill-label">
                  Structural
                  <br />
                  Engineering
                </span>
              </div>
              <div className="solution-pill reveal reveal-delay-2">
                <span className="pill-number">06</span>
                <span className="pill-label">
                  Sourcing
                  <br />
                  solutions
                </span>
              </div>

              {/* Row 3 has light blue fill matching Slide 3 */}
              <div className="solution-pill pill-tinted reveal">
                <span className="pill-number">07</span>
                <span className="pill-label">
                  Embedded
                  <br />
                  Systems
                </span>
              </div>
              <div className="solution-pill pill-tinted reveal reveal-delay-1">
                <span className="pill-number">08</span>
                <span className="pill-label">
                  AI &amp;
                  <br />
                  Deep Learning
                </span>
              </div>
              <div className="solution-pill pill-tinted reveal reveal-delay-2">
                <span className="pill-number">09</span>
                <span className="pill-label">
                  IoT
                  <br />
                  Image processing
                </span>
              </div>
            </div>

            {/* Right Merritt Gears/Brain/Circuit Illustration */}
            <div className="solutions-illustration reveal reveal-delay-2">
              <img
                src="/assets/image6.png?v=2"
                alt="Merritt Innovative Engineering Solutions"
              />
            </div>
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
            HOW WE WORK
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
                  TCO savings in engineering services for global clients
                </div>
              </div>
            </div>

            {/* Right Unified Spotlight Card: 87 & 56 days side by side */}
            <div className="outcomes-spotlight-card reveal reveal-delay-2">
              <div className="spotlight-eyebrow">TALENT VELOCITY</div>
              <div className="spotlight-stats-row">
                <div className="spotlight-stat-group">
                  <div className="outcome-big-num">87</div>
                  <div className="outcome-desc">
                    Engineering talent ramp-up in
                  </div>
                </div>
                <div className="spotlight-divider"></div>
                <div className="spotlight-stat-group">
                  <div className="outcome-big-num">56 days</div>
                  <div className="outcome-desc">for single project</div>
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
                  src="/assets/image10.png"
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
                src="/assets/image9.png"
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
                CERTIFICATIONS &amp; PROCESSES
              </h3>
              <img
                src="/assets/image11.png"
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
                  Peenya Industrial Area Phase VI Peenya, Bengaluru, Karnataka
                  560 058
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

        {/* ====================================================================
            SLIDE 9: PRODUCT DESIGN AND DEVELOPMENT (3x3 MATRIX)
            ==================================================================== */}
        <section
          className="slide-matrix-section"
          id="product-design-development"
        >
          <div className="matrix-top-bar reveal">
            <h2 className="matrix-section-title">
              Product Design and Development
            </h2>
          </div>

          <div className="matrix-cards-grid">
            {/* Card 1 */}
            <article className="matrix-card reveal">
              <div className="matrix-card-body">
                <h3 className="matrix-card-heading">
                  Transportation &amp; E-mobility
                </h3>
                <p className="matrix-card-text">
                  EV gearboxes, 2T rear axle for LCV, Gearbox for utility
                  trucks, Garbage compactor,
                  <br />
                  EV-two wheeler
                </p>
              </div>
              <div className="matrix-card-footer">New product design</div>
            </article>

            {/* Card 2 */}
            <article className="matrix-card reveal reveal-delay-1">
              <div className="matrix-card-body">
                <h3 className="matrix-card-heading">Defence</h3>
                <p className="matrix-card-text">
                  Pneumatic mast, Flat bed structures, Floating canopy, Trans
                  axle gearbox
                </p>
              </div>
              <div className="matrix-card-footer">
                New product design/ development
              </div>
            </article>

            {/* Card 3 */}
            <article className="matrix-card reveal reveal-delay-2">
              <div className="matrix-card-body">
                <h3 className="matrix-card-heading">
                  Consumer/ Healthcare/ Grain process
                </h3>
                <p className="matrix-card-text">
                  Sewing machine (Mech./ Digital),
                  <br />
                  O2 Concentrator, Rise grader sensor, Coffee bean feeder
                </p>
              </div>
              <div className="matrix-card-footer">
                New product design and development
              </div>
            </article>

            {/* Card 4 */}
            <article className="matrix-card reveal">
              <div className="matrix-card-body">
                <h3 className="matrix-card-heading">
                  Construction &amp; Mining
                </h3>
                <p className="matrix-card-text">
                  Motor grader, GET, Backhoe loader rear axle (hub, brake
                  assembly &amp; shaft),
                  <br />
                  Dust suppression system,
                  <br />
                  Dump truck structure
                </p>
              </div>
              <div className="matrix-card-footer">
                New product design/ development
              </div>
            </article>

            {/* Card 5 */}
            <article className="matrix-card reveal reveal-delay-1">
              <div className="matrix-card-body">
                <h3 className="matrix-card-heading">Aerospace</h3>
                <p className="matrix-card-text">
                  Door latches, Hinge assemblies,
                  <br />
                  Pre-charged cylinders, Hoses, Springs, Electrical &amp;
                  Electronic products
                </p>
              </div>
              <div className="matrix-card-footer">
                Reverse engineering, CAD support
              </div>
            </article>

            {/* Card 6 */}
            <article className="matrix-card reveal reveal-delay-2">
              <div className="matrix-card-body">
                <h3 className="matrix-card-heading">IoT &amp; Analytics</h3>
                <p className="matrix-card-text">
                  IIoT devices (Vibration, noise and temperature), Biogas
                  detector integration, Data collection node, Gateways
                </p>
              </div>
              <div className="matrix-card-footer">
                New product design and development
              </div>
            </article>

            {/* Card 7 */}
            <article className="matrix-card reveal">
              <div className="matrix-card-body">
                <h3 className="matrix-card-heading">Material handling</h3>
                <p className="matrix-card-text">
                  Cable feeders, load lift &amp; tilting, 50T Trolley, Power
                  free &amp; Overhead conveyor, Lift, &amp; Rotary tables,
                  Sidearm lifters, Bulk Material Handling, Ladle cover
                  manipulator
                </p>
              </div>
              <div className="matrix-card-footer">
                New product design/ development
              </div>
            </article>

            {/* Card 8 */}
            <article className="matrix-card reveal reveal-delay-1">
              <div className="matrix-card-body">
                <h3 className="matrix-card-heading">Vacuum processing</h3>
                <p className="matrix-card-text">
                  Solar thermal absorber coating unit,
                  <br />
                  DST glass coating unit, Finger print coater, RRE sputtering
                  chamber
                </p>
              </div>
              <div className="matrix-card-footer">New product design</div>
            </article>

            {/* Card 9 */}
            <article className="matrix-card reveal reveal-delay-2">
              <div className="matrix-card-body">
                <h3 className="matrix-card-heading">
                  SPM, Test rigs and Automation
                </h3>
                <p className="matrix-card-text">
                  Centrifugal casting, Chip compactor, Welding manipulator, PCB
                  test fixtures, <strong>Test Rigs:</strong> ER motor, Automatic
                  door latch, Butterfly valve
                </p>
              </div>
              <div className="matrix-card-footer">
                New product design and automation
              </div>
            </article>
          </div>

          <div className="layout12-right-bars" aria-hidden="true">
            <div className="layout12-bar-black"></div>
            <div className="layout12-bar-blue"></div>
          </div>
        </section>

        {/* ====================================================================
            SLIDE 10: ENGINEERING SERVICES OFFERINGS (3x3 MATRIX)
            ==================================================================== */}
        <section
          className="slide-matrix-section"
          id="engineering-services-offerings"
        >
          <div className="matrix-top-bar reveal">
            <h2 className="matrix-section-title">
              Engineering services offerings
            </h2>
          </div>

          <div className="matrix-cards-grid">
            {/* Card 1: CAD */}
            <article className="matrix-card reveal">
              <div className="matrix-card-body">
                <p className="matrix-card-text">
                  Design and automations, Legacy conversion, Migration, MBD,
                  <br />
                  CAD Tools: SW, Auto CAD, Autodesk Inventor/Vault, NX, Catia,
                  Creo
                </p>
              </div>
              <div className="matrix-card-footer footer-bold">CAD</div>
            </article>

            {/* Card 2: Should costing */}
            <article className="matrix-card reveal reveal-delay-1">
              <div className="matrix-card-body">
                <p className="matrix-card-text">
                  Costing tools and Excel based costing
                  <br />
                  Commodities
                  <br />
                  Machining, Fabrication,
                  <br />
                  Plastics, Sintered, Castings, etc.
                </p>
              </div>
              <div className="matrix-card-footer footer-bold">
                Should costing
              </div>
            </article>

            {/* Card 3: Proto build, Test, Prove-out & Supply */}
            <article className="matrix-card reveal reveal-delay-2">
              <div className="matrix-card-body">
                <p className="matrix-card-text">
                  Product compliance
                  <br />
                  CE, UL, Ex ATEX, Exd, IEC,
                  <br />
                  RoHS, REACH, OSHA, etc..
                  <br />
                  Design for certification
                </p>
              </div>
              <div className="matrix-card-footer footer-bold">
                Proto build, Test, Prove-out &amp; Supply
              </div>
            </article>

            {/* Card 4: CAE */}
            <article className="matrix-card reveal">
              <div className="matrix-card-body">
                <p className="matrix-card-text">
                  Dynamics analysis, Structural: Linear, Non linear, Vibrations,
                  Thermal stress, Impact, Drop, CFD(Flow, Aerodynamic), Thermal
                  CFD, Wind and Seismic load analysis
                </p>
              </div>
              <div className="matrix-card-footer footer-bold">CAE</div>
            </article>

            {/* Card 5: Teardown, Reverse engineering */}
            <article className="matrix-card reveal reveal-delay-1">
              <div className="matrix-card-body">
                <p className="matrix-card-text">
                  CT scanning, digital radiography, CMM,
                  <br />
                  CMM gear measurement,
                  <br />
                  3D scanning, material analysis,
                  <br />
                  surface treatment analysis
                </p>
              </div>
              <div className="matrix-card-footer footer-bold">
                Teardown, Reverse engineering
              </div>
            </article>

            {/* Card 6: Technical Documentation */}
            <article className="matrix-card reveal reveal-delay-2">
              <div className="matrix-card-body">
                <p className="matrix-card-text">
                  Parts catalogue, Operation and maintenance manual, Assembly
                  instructions, Product brochures
                </p>
              </div>
              <div className="matrix-card-footer footer-bold">
                Technical Documentation
              </div>
            </article>

            {/* Card 7: Product integration */}
            <article className="matrix-card reveal">
              <div className="matrix-card-body">
                <p className="matrix-card-text">
                  PLC (Siemens, Delta, Rockwel, Mitsubishi), Microcontrollers,
                  HMI, Sensors, Safety Interlocks
                </p>
              </div>
              <div className="matrix-card-footer footer-bold">
                Product integration
              </div>
            </article>

            {/* Card 8: Re-Engineering */}
            <article className="matrix-card reveal reveal-delay-1">
              <div className="matrix-card-body">
                <p className="matrix-card-text">
                  Design Optimization
                  <br />
                  Value Analysis,
                  <br />
                  Value Engineering (VAVE)
                  <br />
                  Cost Reduction,
                </p>
              </div>
              <div className="matrix-card-footer footer-bold">
                Re-Engineering
              </div>
            </article>

            {/* Card 9: Supply chain */}
            <article className="matrix-card reveal reveal-delay-2">
              <div className="matrix-card-body">
                <p className="matrix-card-text">
                  SCM
                  <br />
                  Product Commercialization &amp;
                  <br />
                  Supply
                </p>
              </div>
              <div className="matrix-card-footer footer-bold">Supply chain</div>
            </article>
          </div>

          <div className="layout12-right-bars" aria-hidden="true">
            <div className="layout12-bar-black"></div>
            <div className="layout12-bar-blue"></div>
          </div>
        </section>
      </main>
    </>
  );
}
