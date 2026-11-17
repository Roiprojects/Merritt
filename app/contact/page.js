'use client';

import { useState } from 'react';
import TopHeader from '../components/TopHeader';
import NetworkGraphic from '../components/NetworkGraphic';

export default function ContactPage() {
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
        {/* CONNECT BANNER */}
        <section className="subpage-banner">
          <div className="subpage-eyebrow reveal">
            CONNECT · MERRITT × CONCUR ENGINEERING
          </div>
          <h1 className="subpage-title reveal reveal-delay-1">
            Let’s build what’s next.
          </h1>
          <p className="subpage-lead reveal reveal-delay-2">
            Start a conversation with our teams in India and the United States.
          </p>
        </section>

        {/* SLIDE 8 EXACT CONTACT LAYOUT */}
        <section className="slide-contact" style={{ borderTop: 'none' }}>
          <div className="contact-layout-grid">
            {/* Left Stack: India & USA Rounded Cards (Exact Slide 8) */}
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

            {/* Right Connected Ovals Network Graphic (Exact Slide 8) */}
            <div className="contact-network-graphic reveal reveal-delay-2">
              <NetworkGraphic />
            </div>
          </div>
        </section>

        {/* START A CONVERSATION FORM + LEADERSHIP CONTACTS */}
        <section className="subpage-section" style={{ paddingTop: '12px' }}>
          <div className="contact-layout-grid">
            <div className="inquiry-form-card reveal">
              <h2 className="inquiry-form-title">Send an Engineering Inquiry</h2>
              <p className="inquiry-form-sub">
                Partner with us to turn ambitious ideas into exceptional
                engineering outcomes.
              </p>
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      type="text"
                      id="contact-name"
                      className="form-control"
                      placeholder="Full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-company">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      id="contact-company"
                      className="form-control"
                      placeholder="Company name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Work Email</label>
                    <input
                      type="email"
                      id="contact-email"
                      className="form-control"
                      placeholder="name@company.com"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input
                      type="tel"
                      id="contact-phone"
                      className="form-control"
                      placeholder="+1 / +91"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-team">Team to Connect With</label>
                    <select
                      id="contact-team"
                      className="form-control"
                      required
                    >
                      <option value="India & USA Teams">
                        Both India &amp; USA Teams
                      </option>
                      <option value="India - Merritt Innovative Solutions">
                        India — Merritt Innovative Solutions India Pvt Ltd
                      </option>
                      <option value="USA - Concur Engineering Solutions">
                        USA — Concur Engineering Solutions LLC
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-solution">Solution Area</label>
                    <select
                      id="contact-solution"
                      className="form-control"
                      required
                    >
                      <option value="Engineering Services">
                        Engineering Services
                      </option>
                      <option value="Engineering Staffing">
                        Engineering Staffing
                      </option>
                      <option value="Product Engineering">
                        Product Engineering
                      </option>
                      <option value="Manufacturing Solutions">
                        Manufacturing Solutions
                      </option>
                      <option value="Material Handling">
                        Material Handling
                      </option>
                      <option value="CAD / CAE Services">
                        CAD / CAE Services
                      </option>
                      <option value="Sourcing & Should Costing">
                        Sourcing Solutions / Should Costing
                      </option>
                      <option value="Embedded Systems / AI / IoT">
                        Embedded Systems / AI &amp; Deep Learning / IoT
                      </option>
                    </select>
                  </div>
                  <div className="form-group full-width">
                    <label htmlFor="contact-message">
                      Project Requirements
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      className="form-control"
                      placeholder="Tell us about your product engineering, CAD/CAE, proto build, or staffing goals..."
                      required
                    ></textarea>
                  </div>
                  <div className="form-group full-width">
                    <button
                      type="submit"
                      className="btn-primary-blue"
                      disabled={submitting}
                    >
                      {submitting ? 'Sending...' : 'Start a Conversation'}
                    </button>
                    {submitted && (
                      <div className="form-status-msg">
                        Thank you for reaching out! Our engineering leadership
                        team will respond shortly.
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </div>

            {/* Leadership & Quality Assurance Box (From Slide 7) */}
            <div
              className="quality-policy-box reveal reveal-delay-1"
              style={{ marginBottom: 0 }}
            >
              <div className="quality-policy-label">
                LEADERSHIP &amp; QUALITY COMMITMENT
              </div>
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
                    Managing Director  ·  Merritt Innovative Solutions India Pvt
                    Ltd
                  </div>
                </div>
                <div>
                  <div className="signatory-name">Kalidas Surapaneni</div>
                  <div className="signatory-role">
                    CEO  ·  Concur Engineering Solutions LLC
                  </div>
                </div>
              </div>
              <div
                className="urs-badges-row"
                style={{ paddingLeft: 0, marginTop: '28px' }}
              >
                <img
                  src="/assets/image12.jpg"
                  alt="URS ISO 27001 UKAS Management Systems"
                  className="urs-badge-img"
                  style={{ height: '86px' }}
                />
                <img
                  src="/assets/image13.png"
                  alt="URS ISO 9001 UKAS Management Systems"
                  className="urs-badge-img"
                  style={{ height: '86px' }}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
