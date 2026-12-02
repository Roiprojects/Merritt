import Link from 'next/link';
import TopHeader from '../components/TopHeader';

export const metadata = {
  title: 'Engineering Services Offerings | Merritt Innovative Engineering',
  description:
    'Engineering services offerings: CAD, Should costing, Proto build, Test, Prove-out & Supply, CAE, Teardown & Reverse engineering, Technical Documentation, Product integration, Re-Engineering, and Supply chain.',
};

export default function EngineeringServicesPage() {
  return (
    <>
      <TopHeader />

      <main>
        <section
          className="slide-matrix-section engineering-services-enhanced"
          id="engineering-services-offerings"
          style={{ minHeight: 'calc(100vh - 92px)', borderTop: 'none' }}
        >
          <div className="matrix-top-bar reveal">
            <div>
              <span className="es-eyebrow">CAPABILITIES &amp; DELIVERY</span>
              <h1 className="matrix-section-title">
                Engineering services offerings
              </h1>
              <p className="es-subtitle">
                End-to-end engineering support across CAD, simulation,
                prototyping, compliance, documentation, and supply chain.
              </p>
            </div>
            <Link href="/" className="es-back-link">
              &larr; Back to Home
            </Link>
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
