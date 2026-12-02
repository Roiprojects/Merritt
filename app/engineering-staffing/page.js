import Link from 'next/link';
import TopHeader from '../components/TopHeader';

export const metadata = {
  title: 'Engineering Staffing — M.KONNEKT | Merritt Innovative Engineering',
  description:
    'M.KONNEKT Staffing Solutions: Connecting people with stellar companies and skilled professionals with their ideal careers. Our approach, hiring & onboarding, assessment & training, engagement models, resources on tap, and the M.KONNEKT advantage.',
};

export default function EngineeringStaffingPage() {
  return (
    <>
      <TopHeader />

      <main className="staffing-page">
        {/* ================================================================
            01. HERO / M.KONNEKT OVERVIEW
            ================================================================ */}
        <section className="staffing-hero">
          <div className="staffing-container">
            <div className="staffing-top-nav reveal">
              <span className="staffing-pill-eyebrow">
                PEOPLE &bull; EXPERTISE &bull; OPPORTUNITY
              </span>
              <Link href="/" className="es-back-link">
                &larr; Back to Home
              </Link>
            </div>

            <div className="staffing-hero-grid">
              <div className="staffing-hero-copy reveal">
                <h1 className="staffing-hero-title">
                  M.KONNEKT{' '}
                  <span className="staffing-hero-subbrand">
                    Engineering Staffing
                  </span>
                </h1>
                <p className="staffing-hero-lead">
                  Connecting people with stellar companies. Connecting skilled
                  professionals with their ideal careers.
                </p>

                <div className="staffing-hero-badges">
                  <div className="staffing-hero-badge">
                    <span className="staffing-badge-dot" />
                    Connecting people with stellar companies
                  </div>
                  <div className="staffing-hero-badge">
                    <span className="staffing-badge-dot" />
                    Connecting skilled professionals with their ideal careers
                  </div>
                </div>

                <div className="staffing-hero-actions">
                  <Link href="/contact" className="staffing-cta-primary">
                    LET&apos;S GROW TOGETHER &rarr;
                  </Link>
                  <a href="#engagement-models" className="staffing-cta-secondary">
                    Explore Engagement Models
                  </a>
                </div>
              </div>

              <div className="staffing-hero-visual reveal reveal-delay-1">
                <img
                  src="/assets/staffing/image1.png"
                  alt="M.KONNEKT connecting the best — Promise of Value: Quality, Speed, Cost, Innovation"
                  className="staffing-hero-img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            02. OUR APPROACH
            ================================================================ */}
        <section className="staffing-section staffing-section-light" id="our-approach">
          <div className="staffing-container">
            <div className="staffing-section-header reveal">
              <div className="staffing-section-header-left">
                <span className="staffing-eyebrow">OUR APPROACH</span>
                <h2 className="staffing-heading">A holistic approach to staffing</h2>
                <p className="staffing-subtitle">
                  Specialized recruitment expertise, engineering insight and a
                  rigorous candidate assessment process.
                </p>
                <p className="staffing-highlight-line">
                  The right people. The right skills. The right fit.
                </p>
              </div>
              <img
                src="/assets/staffing/image2.png"
                alt="M.KONNEKT connecting the best"
                className="staffing-corner-logo"
              />
            </div>

            <div className="staffing-cards-3">
              <article className="staffing-card reveal">
                <span className="staffing-card-num">01</span>
                <h3 className="staffing-card-title">Recruitment expertise</h3>
                <p className="staffing-card-text">
                  Experienced specialists develop tailored workforce solutions
                  around your business needs.
                </p>
              </article>

              <article className="staffing-card reveal reveal-delay-1">
                <span className="staffing-card-num">02</span>
                <h3 className="staffing-card-title">Engineering insight</h3>
                <p className="staffing-card-text">
                  Engineering expertise and HR recruitment skills help pinpoint
                  candidates with the right capabilities.
                </p>
              </article>

              <article className="staffing-card reveal reveal-delay-2">
                <span className="staffing-card-num">03</span>
                <h3 className="staffing-card-title">Confident selection</h3>
                <p className="staffing-card-text">
                  Comprehensive vetting and in-depth skill assessments support
                  efficient, informed hiring decisions.
                </p>
              </article>
            </div>

            <div className="staffing-slide-meta">
              <span>M.KONNEKT &nbsp;|&nbsp; STAFFING SOLUTIONS</span>
              <span>02</span>
            </div>
          </div>
        </section>

        {/* ================================================================
            03. HIRING & ONBOARDING
            ================================================================ */}
        <section className="staffing-section staffing-section-tint" id="hiring-onboarding">
          <div className="staffing-container">
            <div className="staffing-section-header reveal">
              <div className="staffing-section-header-left">
                <span className="staffing-eyebrow">HIRING &amp; ONBOARDING</span>
                <h2 className="staffing-heading">Hiring and onboarding process</h2>
                <p className="staffing-subtitle">
                  A structured cycle to attract, assess, grow and train talent.
                </p>
              </div>
              <img
                src="/assets/staffing/image2.png"
                alt="M.KONNEKT connecting the best"
                className="staffing-corner-logo"
              />
            </div>

            <div className="staffing-cards-4">
              <article className="staffing-process-card reveal">
                <div className="staffing-process-top">
                  <span className="staffing-process-num">01</span>
                  <span className="staffing-process-tag">ATTRACT</span>
                </div>
                <p className="staffing-card-text">
                  Advertise on premier job boards and social channels. Partner
                  with boutique recruitment agencies to find specialized talent.
                </p>
              </article>

              <article className="staffing-process-card reveal reveal-delay-1">
                <div className="staffing-process-top">
                  <span className="staffing-process-num">02</span>
                  <span className="staffing-process-tag">ASSESS</span>
                </div>
                <p className="staffing-card-text">
                  Evaluate candidates through a comprehensive vetting process and
                  relevant skill assessments.
                </p>
              </article>

              <article className="staffing-process-card reveal reveal-delay-2">
                <div className="staffing-process-top">
                  <span className="staffing-process-num">03</span>
                  <span className="staffing-process-tag">GROW</span>
                </div>
                <p className="staffing-card-text">
                  Identify the capabilities and potential needed to support the
                  team and the role.
                </p>
              </article>

              <article className="staffing-process-card reveal reveal-delay-3">
                <div className="staffing-process-top">
                  <span className="staffing-process-num">04</span>
                  <span className="staffing-process-tag">TRAIN</span>
                </div>
                <p className="staffing-card-text">
                  Build technical capability through targeted upskilling and
                  reskilling.
                </p>
              </article>
            </div>

            <div className="staffing-callout-banner reveal">
              A workforce approach designed to support a positive, diverse and
              capable team culture.
            </div>

            <div className="staffing-slide-meta">
              <span>M.KONNEKT &nbsp;|&nbsp; STAFFING SOLUTIONS</span>
              <span>03</span>
            </div>
          </div>
        </section>

        {/* ================================================================
            04. ASSESSMENT & TRAINING
            ================================================================ */}
        <section className="staffing-section staffing-section-light" id="assessment-training">
          <div className="staffing-container">
            <div className="staffing-section-header reveal">
              <div className="staffing-section-header-left">
                <span className="staffing-eyebrow">ASSESSMENT &amp; TRAINING</span>
                <h2 className="staffing-heading">
                  Build capability across the workforce
                </h2>
                <p className="staffing-subtitle">
                  We maximize team potential and organizational success through
                  assessment, upskilling and reskilling.
                </p>
              </div>
              <img
                src="/assets/staffing/image2.png"
                alt="M.KONNEKT connecting the best"
                className="staffing-corner-logo"
              />
            </div>

            <div className="staffing-cards-2">
              {/* NEW HIRES */}
              <article className="staffing-track-card reveal">
                <div className="staffing-track-header">
                  <span className="staffing-track-badge">NEW HIRES</span>
                  <h3 className="staffing-track-sub">
                    Bring the right talent on board
                  </h3>
                </div>

                <div className="staffing-track-block">
                  <h4 className="staffing-track-block-title">
                    Talent assessment
                  </h4>
                  <p className="staffing-track-block-lead">
                    Customized to suit customer needs — Technical, CAD/CAE,
                    domain knowledge and delivery process tests.
                  </p>
                  <ul className="staffing-bullet-list">
                    <li>Technical tests and assessments</li>
                    <li>CAD/CAE tool tests</li>
                    <li>Domain knowledge tests</li>
                    <li>Delivery process tests</li>
                  </ul>
                </div>

                <div className="staffing-track-block">
                  <h4 className="staffing-track-block-title">
                    Upskilling and reskilling
                  </h4>
                  <p className="staffing-card-text">
                    Tool-level and engineering-domain training to close
                    workforce skills gaps and help ensure enough skilled workers
                    are available for open positions.
                  </p>
                </div>
              </article>

              {/* EXISTING WORKFORCE */}
              <article className="staffing-track-card reveal reveal-delay-1">
                <div className="staffing-track-header">
                  <span className="staffing-track-badge">
                    EXISTING WORKFORCE
                  </span>
                  <h3 className="staffing-track-sub">
                    Build skills. Grow capabilities.
                  </h3>
                </div>

                <div className="staffing-track-block">
                  <h4 className="staffing-track-block-title">
                    Talent assessment
                  </h4>
                  <p className="staffing-track-block-lead">
                    Understand skills, expertise and career goals
                  </p>
                  <p className="staffing-card-text">
                    Identifying skills, expertise and career goals, alongside
                    talent gaps, provides a complete picture of the technical
                    team. Map skills, expertise, career goals and talent gaps
                    across the team.
                  </p>
                </div>

                <div className="staffing-track-block">
                  <h4 className="staffing-track-block-title">
                    Upskilling and reskilling
                  </h4>
                  <p className="staffing-card-text">
                    Tailored training gives employees access to the resources,
                    technical skills and knowledge essential for their growth.
                  </p>
                </div>
              </article>
            </div>

            <div className="staffing-outcome-strip reveal">
              <span>AGILE WORKFORCE</span>
              <span>ENHANCED PRODUCTIVITY</span>
              <span>FUTURE-READY TALENT</span>
              <span>BUSINESS GROWTH</span>
            </div>

            <div className="staffing-slide-meta">
              <span>M.KONNEKT &nbsp;|&nbsp; STAFFING SOLUTIONS</span>
              <span>04</span>
            </div>
          </div>
        </section>

        {/* ================================================================
            05. ENGAGEMENT MODELS
            ================================================================ */}
        <section className="staffing-section staffing-section-tint" id="engagement-models">
          <div className="staffing-container">
            <div className="staffing-section-header reveal">
              <div className="staffing-section-header-left">
                <span className="staffing-eyebrow">ENGAGEMENT MODELS</span>
                <h2 className="staffing-heading">
                  Flexible engagement and business models
                </h2>
                <p className="staffing-subtitle">
                  Choose the delivery setup that best fits your project,
                  duration and operating model.
                </p>
              </div>
              <img
                src="/assets/staffing/image2.png"
                alt="M.KONNEKT connecting the best"
                className="staffing-corner-logo"
              />
            </div>

            <div className="staffing-cards-2">
              <article className="staffing-model-card reveal">
                <div className="staffing-model-header">
                  <span className="staffing-model-num">01</span>
                  <span className="staffing-model-label">
                    CLIENT LOCATION &bull; SHORT / LONG TERM
                  </span>
                </div>
                <ul className="staffing-bullet-list">
                  <li>Contract engineers for short- and long-term needs</li>
                  <li>Client provides infrastructure and manages projects</li>
                  <li>Billing based on time and materials (T&amp;M)</li>
                </ul>
              </article>

              <article className="staffing-model-card reveal reveal-delay-1">
                <div className="staffing-model-header">
                  <span className="staffing-model-num">02</span>
                  <span className="staffing-model-label">
                    CLIENT LOCATION &bull; PROJECT SPECIFIC
                  </span>
                </div>
                <ul className="staffing-bullet-list">
                  <li>Project engineers for client-specific projects</li>
                  <li>
                    Client provides infrastructure; M.KONNEKT manages projects
                  </li>
                  <li>Billing based on fixed price or T&amp;M</li>
                </ul>
              </article>

              <article className="staffing-model-card reveal">
                <div className="staffing-model-header">
                  <span className="staffing-model-num">03</span>
                  <span className="staffing-model-label">
                    M.KONNEKT LOCATION &bull; SHORT / LONG TERM
                  </span>
                </div>
                <ul className="staffing-bullet-list">
                  <li>Contract engineers for short- and long-term needs</li>
                  <li>
                    M.KONNEKT provides infrastructure; client manages projects
                  </li>
                  <li>Billing based on T&amp;M</li>
                </ul>
              </article>

              <article className="staffing-model-card reveal reveal-delay-1">
                <div className="staffing-model-header">
                  <span className="staffing-model-num">04</span>
                  <span className="staffing-model-label">
                    M.KONNEKT LOCATION &bull; PROJECT SPECIFIC
                  </span>
                </div>
                <ul className="staffing-bullet-list">
                  <li>Project engineers for client-specific projects</li>
                  <li>
                    M.KONNEKT provides project-specific infrastructure and
                    management
                  </li>
                  <li>Billing based on T&amp;M or fixed price</li>
                </ul>
              </article>
            </div>

            <div className="staffing-slide-meta">
              <span>M.KONNEKT &nbsp;|&nbsp; STAFFING SOLUTIONS</span>
              <span>05</span>
            </div>
          </div>
        </section>

        {/* ================================================================
            06. RESOURCES ON TAP
            ================================================================ */}
        <section className="staffing-section staffing-section-light" id="resources-on-tap">
          <div className="staffing-container">
            <div className="staffing-tap-grid">
              <div className="staffing-tap-copy reveal">
                <span className="staffing-eyebrow">
                  STAFFING SOLUTIONS &bull; RESOURCES ON TAP
                </span>
                <h2 className="staffing-heading">Resources on Tap</h2>
                <p className="staffing-highlight-line">
                  A responsive workforce, ready when your business needs it.
                </p>
                <p className="staffing-subtitle">
                  As your trusted partner, we work with you to adapt and manage
                  your workforce to meet changing market and business
                  conditions. Together, we ensure your business is equipped for
                  anything.
                </p>
                <div style={{ marginTop: '28px' }}>
                  <Link href="/contact" className="staffing-cta-primary">
                    LET&apos;S GROW TOGETHER &rarr;
                  </Link>
                </div>
              </div>

              <div className="staffing-tap-visual reveal reveal-delay-1">
                <img
                  src="/assets/staffing/image3.png"
                  alt="Resources on Tap — Responsive engineering workforce"
                  className="staffing-tap-img"
                />
              </div>
            </div>

            <div className="staffing-slide-meta">
              <span>M.KONNEKT &nbsp;|&nbsp; STAFFING SOLUTIONS</span>
              <span>06</span>
            </div>
          </div>
        </section>

        {/* ================================================================
            07. THE M.KONNEKT ADVANTAGE
            ================================================================ */}
        <section className="staffing-section staffing-section-dark" id="mkonnekt-advantage">
          <div className="staffing-container">
            <div className="staffing-section-header reveal">
              <div className="staffing-section-header-left">
                <span className="staffing-eyebrow staffing-eyebrow-dark">
                  THE M.KONNEKT ADVANTAGE
                </span>
                <h2 className="staffing-heading staffing-heading-dark">
                  Businesses are driven by unpredictable changes
                </h2>
                <p className="staffing-subtitle staffing-subtitle-dark">
                  A flexible workforce helps organizations respond to shifts in
                  demand, priorities and operating models.
                </p>
              </div>
            </div>

            <div className="staffing-drivers-grid">
              <article className="staffing-driver-card reveal">
                <span className="staffing-driver-num">1</span>
                <h3 className="staffing-driver-title">
                  Production fluctuations
                </h3>
                <p className="staffing-driver-text">
                  Respond to changing output and workload.
                </p>
              </article>

              <article className="staffing-driver-card reveal reveal-delay-1">
                <span className="staffing-driver-num">2</span>
                <h3 className="staffing-driver-title">New product launches</h3>
                <p className="staffing-driver-text">
                  Bring the right capabilities online quickly.
                </p>
              </article>

              <article className="staffing-driver-card reveal reveal-delay-2">
                <span className="staffing-driver-num">3</span>
                <h3 className="staffing-driver-title">New locations</h3>
                <p className="staffing-driver-text">
                  Scale teams as operations expand.
                </p>
              </article>

              <article className="staffing-driver-card reveal reveal-delay-3">
                <span className="staffing-driver-num">4</span>
                <h3 className="staffing-driver-title">
                  Reinvented business models
                </h3>
                <p className="staffing-driver-text">
                  Adapt talent to new ways of working.
                </p>
              </article>

              <article className="staffing-driver-card reveal">
                <span className="staffing-driver-num">5</span>
                <h3 className="staffing-driver-title">Cost considerations</h3>
                <p className="staffing-driver-text">
                  Balance workforce capacity with cost efficiency.
                </p>
              </article>
            </div>

            <div className="staffing-value-pillars">
              <div className="staffing-value-pillar reveal">
                <div className="staffing-value-tag">AGILITY</div>
                <div className="staffing-value-desc">Scale on demand</div>
              </div>
              <div className="staffing-value-pillar reveal reveal-delay-1">
                <div className="staffing-value-tag">COST EFFICIENCY</div>
                <div className="staffing-value-desc">Optimize costs</div>
              </div>
              <div className="staffing-value-pillar reveal reveal-delay-2">
                <div className="staffing-value-tag">PRODUCTIVITY</div>
                <div className="staffing-value-desc">Maintain performance</div>
              </div>
              <div className="staffing-value-pillar reveal reveal-delay-3">
                <div className="staffing-value-tag">READINESS</div>
                <div className="staffing-value-desc">
                  Stay ready for what&apos;s next
                </div>
              </div>
            </div>

            <div className="staffing-slide-meta staffing-slide-meta-dark">
              <span>M.KONNEKT &nbsp;|&nbsp; STAFFING SOLUTIONS</span>
              <span>07</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
