'use client';

import { useState } from 'react';
import TopHeader from '../components/TopHeader';

export default function CareersPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      e.target.reset();
      setTimeout(() => setSubmitted(false), 6000);
    }, 500);
  };

  return (
    <>
      <TopHeader />

      <main>
        {/* CAREERS HERO BANNER */}
        <section className="subpage-banner">
          <div className="subpage-eyebrow reveal">
            CAREERS · MERRITT × CONCUR ENGINEERING
          </div>
          <h1 className="subpage-title reveal reveal-delay-1">
            Be a trailblazer
          </h1>
          <p className="subpage-lead reveal reveal-delay-2">
            We bring engineering depth, practical thinking and a collaborative
            mindset to the products and systems that shape tomorrow. Join our
            global engineering teams in India and the United States.
          </p>
        </section>

        {/* ENGINEERING SCALE & VELOCITY HIGHLIGHTS */}
        <section className="subpage-section" style={{ paddingBottom: '24px' }}>
          <div className="solutions-stats-banner reveal">
            <div className="banner-stat-item">
              <span className="banner-stat-highlight">&gt;4750</span>
              <span className="banner-stat-text">
                Engineers across scaled global engineering centers
              </span>
            </div>
            <div className="banner-stat-item">
              <span className="banner-stat-highlight">&gt;200</span>
              <span className="banner-stat-text">
                Core R&amp;D engineers managed by Head of Engineering
              </span>
            </div>
            <div className="banner-stat-item">
              <span className="banner-stat-highlight">87</span>
              <span className="banner-stat-text">
                Engineering talent ramp-up in 56 days for single project
              </span>
            </div>
            <div className="banner-stat-item">
              <span className="banner-stat-highlight">9</span>
              <span className="banner-stat-text">
                Vertical sectors served in Product Engineering
              </span>
            </div>
          </div>
        </section>

        {/* ENGINEERING PRACTICE AREAS (FROM PPTX SOLUTIONS & OFFERINGS) */}
        <section className="subpage-section">
          <div className="section-eyebrow reveal">ENGINEERING DOMAINS</div>
          <h2 className="section-main-title reveal reveal-delay-1">
            Build capacity at the right pace
          </h2>
          <p className="section-subtitle reveal reveal-delay-2">
            Team rightsizing and talent ramp-up · Reskilling and upskilling ·
            Domain experts and consultants on demand.
          </p>

          <div className="careers-domains-grid">
            <article className="career-Opening-card reveal">
              <div>
                <span className="career-badge">01 · Product Engineering</span>
                <h3
                  className="career-role-title"
                  style={{ marginTop: '12px' }}
                >
                  Mechanical &amp; Structural Design Engineers
                </h3>
                <p className="career-role-desc" style={{ marginTop: '10px' }}>
                  New product design and development across Transportation &amp;
                  E-mobility, Construction &amp; Mining, Material Handling,
                  Defence, and Aerospace. CAD Tools: SW, Auto CAD, Autodesk
                  Inventor/Vault, NX, Catia, Creo.
                </p>
              </div>
              <a href="#apply-section" className="career-apply-link">
                Apply for this domain &rarr;
              </a>
            </article>

            <article className="career-Opening-card reveal reveal-delay-1">
              <div>
                <span className="career-badge">04 · Simulation &amp; Analysis</span>
                <h3
                  className="career-role-title"
                  style={{ marginTop: '12px' }}
                >
                  CAE &amp; Structural / CFD Specialists
                </h3>
                <p className="career-role-desc" style={{ marginTop: '10px' }}>
                  Dynamics analysis, Structural: Linear, Non linear, Vibrations,
                  Thermal stress, Impact, Drop, CFD (Flow, Aerodynamic), Thermal
                  CFD, Wind and Seismic load analysis.
                </p>
              </div>
              <a href="#apply-section" className="career-apply-link">
                Apply for this domain &rarr;
              </a>
            </article>

            <article className="career-Opening-card reveal reveal-delay-2">
              <div>
                <span className="career-badge">
                  07 · 08 · 09 · Digital &amp; Embedded
                </span>
                <h3
                  className="career-role-title"
                  style={{ marginTop: '12px' }}
                >
                  Embedded Systems, IoT &amp; AI / Deep Learning
                </h3>
                <p className="career-role-desc" style={{ marginTop: '10px' }}>
                  PLC (Siemens, Delta, Rockwel, Mitsubishi), Microcontrollers,
                  HMI, Sensors, Safety Interlocks, IIoT devices (Vibration,
                  noise and temperature), Gateways, and Image processing.
                </p>
              </div>
              <a href="#apply-section" className="career-apply-link">
                Apply for this domain &rarr;
              </a>
            </article>

            <article className="career-Opening-card reveal">
              <div>
                <span className="career-badge">
                  06 · Value &amp; Cost Engineering
                </span>
                <h3
                  className="career-role-title"
                  style={{ marginTop: '12px' }}
                >
                  Should Costing, VAVE &amp; Teardown Engineers
                </h3>
                <p className="career-role-desc" style={{ marginTop: '10px' }}>
                  Design Optimization, Value Analysis, Value Engineering (VAVE),
                  Cost Reduction, Re-Engineering, CT scanning, CMM, 3D scanning,
                  and material analysis.
                </p>
              </div>
              <a href="#apply-section" className="career-apply-link">
                Apply for this domain &rarr;
              </a>
            </article>

            <article className="career-Opening-card reveal reveal-delay-1">
              <div>
                <span className="career-badge">Manufacturing &amp; NPI</span>
                <h3
                  className="career-role-title"
                  style={{ marginTop: '12px' }}
                >
                  SPM, Test Rigs, Proto Build &amp; Compliance
                </h3>
                <p className="career-role-desc" style={{ marginTop: '10px' }}>
                  Proto build, Test, Prove-out &amp; Supply. Product compliance:
                  CE, UL, Ex ATEX, Exd, IEC, RoHS, REACH, OSHA, Design for
                  certification.
                </p>
              </div>
              <a href="#apply-section" className="career-apply-link">
                Apply for this domain &rarr;
              </a>
            </article>

            <article className="career-Opening-card reveal reveal-delay-2">
              <div>
                <span className="career-badge">Documentation &amp; SCM</span>
                <h3
                  className="career-role-title"
                  style={{ marginTop: '12px' }}
                >
                  Technical Documentation &amp; Supply Chain
                </h3>
                <p className="career-role-desc" style={{ marginTop: '10px' }}>
                  Parts catalogue, Operation and maintenance manual, Assembly
                  instructions, Product brochures, SCM, Product
                  Commercialization &amp; Supply.
                </p>
              </div>
              <a href="#apply-section" className="career-apply-link">
                Apply for this domain &rarr;
              </a>
            </article>
          </div>
        </section>

        {/* APPLICATION & TALENT CONNECT SECTION */}
        <section
          className="subpage-section"
          id="apply-section"
          style={{ paddingTop: '16px' }}
        >
          <div className="contact-layout-grid">
            <div className="inquiry-form-card reveal">
              <h2 className="inquiry-form-title">
                Connect with our Engineering Talent Team
              </h2>
              <p className="inquiry-form-sub">
                Share your engineering profile for opportunities in Bengaluru,
                India or Nashua, NH, USA.
              </p>
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="candidate-name">Full Name</label>
                    <input
                      type="text"
                      id="candidate-name"
                      className="form-control"
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="candidate-email">Email Address</label>
                    <input
                      type="email"
                      id="candidate-email"
                      className="form-control"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="candidate-phone">Phone Number</label>
                    <input
                      type="tel"
                      id="candidate-phone"
                      className="form-control"
                      placeholder="+91 / +1"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="candidate-domain">
                      Engineering Specialization
                    </label>
                    <select
                      id="candidate-domain"
                      className="form-control"
                      required
                    >
                      <option value="">Select domain...</option>
                      <option value="Mechanical Products">
                        01 · Mechanical Products
                      </option>
                      <option value="Engineering Services">
                        02 · Engineering Services (CAD / CAE)
                      </option>
                      <option value="Material Handling">
                        03 · Material Handling
                      </option>
                      <option value="Structural Engineering">
                        05 · Structural Engineering
                      </option>
                      <option value="Sourcing & Should Costing">
                        06 · Sourcing Solutions &amp; Should Costing
                      </option>
                      <option value="Embedded Systems">
                        07 · Embedded Systems &amp; PLC
                      </option>
                      <option value="AI & Deep Learning">
                        08 · AI &amp; Deep Learning
                      </option>
                      <option value="IoT & Image Processing">
                        09 · IoT &amp; Image Processing
                      </option>
                    </select>
                  </div>
                  <div className="form-group full-width">
                    <label htmlFor="candidate-location">
                      Preferred Location
                    </label>
                    <select
                      id="candidate-location"
                      className="form-control"
                      required
                    >
                      <option value="India - Bengaluru">
                        India — Merritt Innovative Solutions India Pvt Ltd
                        (Bengaluru)
                      </option>
                      <option value="USA - Nashua NH">
                        USA — Concur Engineering Solutions LLC (Nashua, NH)
                      </option>
                    </select>
                  </div>
                  <div className="form-group full-width">
                    <label htmlFor="candidate-summary">
                      Experience &amp; CAD / CAE / Engineering Tools
                    </label>
                    <textarea
                      id="candidate-summary"
                      rows={4}
                      className="form-control"
                      placeholder="Briefly describe your product engineering experience, tools (SW, Auto CAD, Inventor, NX, Catia, Creo, PLC, etc.), and notice period..."
                    ></textarea>
                  </div>
                  <div className="form-group full-width">
                    <button
                      type="submit"
                      className="btn-primary-blue"
                      disabled={submitting}
                    >
                      {submitting ? 'Sending...' : 'Submit Application'}
                    </button>
                    {submitted && (
                      <div className="form-status-msg">
                        Thank you! Your engineering profile has been recorded.
                        You can also email info@merritt.in or
                        kalidas.surapaneni@concurengineering.com directly.
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </div>

            {/* Direct Recruiting Contacts (India & USA Cards from Slide 8) */}
            <div className="contact-cards-stack">
              <div className="office-card reveal reveal-delay-1">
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

              <div className="office-card reveal reveal-delay-2">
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
          </div>
        </section>
      </main>
    </>
  );
}
