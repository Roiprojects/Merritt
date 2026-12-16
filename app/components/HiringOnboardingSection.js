'use client';

import { useEffect, useRef, useState } from 'react';

export default function HiringOnboardingSection() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`staffing-section hiring-master-section${active ? ' hiring-active' : ''}`}
      id="hiring-onboarding"
    >
      {/* Upper Header Band: Ice-blue gradient + subtle folded-paper accent */}
      <div className="hiring-header-band">
        <div className="hiring-folded-paper" aria-hidden="true" />
        <div className="staffing-container hiring-header-inner">
          <div className="hiring-header-left">
            <span className="hiring-eyebrow-label">HIRING &amp; ONBOARDING</span>
            <h2 className="hiring-main-heading">Hiring and onboarding process</h2>
            <p className="hiring-main-subtitle">
              A structured cycle to attract, assess, grow and train talent.
            </p>
          </div>
          <div className="hiring-3d-stage" aria-hidden="true">
            <div className="hiring-3d-cube">
              <span className="cube-face cube-front" />
              <span className="cube-face cube-back" />
              <span className="cube-face cube-right" />
              <span className="cube-face cube-left" />
              <span className="cube-face cube-top" />
              <span className="cube-face cube-bottom" />
            </div>
            <div className="hiring-3d-ring" />
          </div>
          <img
            src="/assets/staffing/image2.png"
            alt="M.KONNEKT connecting the best"
            className="hiring-corner-logo"
          />
        </div>
      </div>

      {/* Warm Off-White Body: 4 Cards + 3 Animated Arrows + Inset Navy Footer */}
      <div className="hiring-body-band">
        <div className="staffing-container hiring-body-inner">
          <div className="hiring-cards-flow">
            {/* 01 ATTRACT */}
            <article className="hiring-card hiring-card-attract">
              <div className="hiring-card-top">
                <span className="hiring-card-num">01</span>
                <span className="hiring-card-title">ATTRACT</span>
              </div>
              <p className="hiring-card-copy">
                Advertise on premier job boards and social channels. Partner with
                boutique recruitment agencies to find specialized talent.
              </p>
            </article>

            {/* Arrow 1 */}
            <div className="hiring-arrow-gap hiring-arrow-1" aria-hidden="true">
              <div className="hiring-arrow-track">
                <svg
                  className="hiring-arrow-svg"
                  viewBox="0 0 36 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="1"
                    y1="7"
                    x2="33"
                    y2="7"
                    stroke="#165bbe"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <polyline
                    points="27,2 33.5,7 27,12"
                    stroke="#165bbe"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="hiring-live-dot" />
              </div>
            </div>

            {/* 02 ASSESS */}
            <article className="hiring-card hiring-card-assess">
              <div className="hiring-card-top">
                <span className="hiring-card-num">02</span>
                <span className="hiring-card-title">ASSESS</span>
              </div>
              <p className="hiring-card-copy">
                Evaluate candidates through a comprehensive vetting process and
                relevant skill assessments.
              </p>
            </article>

            {/* Arrow 2 */}
            <div className="hiring-arrow-gap hiring-arrow-2" aria-hidden="true">
              <div className="hiring-arrow-track">
                <svg
                  className="hiring-arrow-svg"
                  viewBox="0 0 36 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="1"
                    y1="7"
                    x2="33"
                    y2="7"
                    stroke="#165bbe"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <polyline
                    points="27,2 33.5,7 27,12"
                    stroke="#165bbe"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="hiring-live-dot" />
              </div>
            </div>

            {/* 03 GROW */}
            <article className="hiring-card hiring-card-grow">
              <div className="hiring-card-top">
                <span className="hiring-card-num">03</span>
                <span className="hiring-card-title">GROW</span>
              </div>
              <p className="hiring-card-copy">
                Identify the capabilities and potential needed to support the
                team and the role.
              </p>
            </article>

            {/* Arrow 3 */}
            <div className="hiring-arrow-gap hiring-arrow-3" aria-hidden="true">
              <div className="hiring-arrow-track">
                <svg
                  className="hiring-arrow-svg"
                  viewBox="0 0 36 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="1"
                    y1="7"
                    x2="33"
                    y2="7"
                    stroke="#165bbe"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <polyline
                    points="27,2 33.5,7 27,12"
                    stroke="#165bbe"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="hiring-live-dot" />
              </div>
            </div>

            {/* 04 TRAIN */}
            <article className="hiring-card hiring-card-train">
              <div className="hiring-card-top">
                <span className="hiring-card-num">04</span>
                <span className="hiring-card-title">TRAIN</span>
              </div>
              <p className="hiring-card-copy">
                Build technical capability through targeted upskilling and
                reskilling.
              </p>
            </article>
          </div>

          <div className="hiring-footer-bar">
            A workforce approach designed to support a positive, diverse and
            capable team culture.
          </div>
        </div>
      </div>
    </section>
  );
}
