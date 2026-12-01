import Link from 'next/link';
import TopHeader from '../components/TopHeader';

export const metadata = {
  title: 'Product Engineering | Merritt Innovative Engineering',
  description:
    'Product Design and Development across Transportation & E-mobility, Defence, Consumer/Healthcare, Construction & Mining, Aerospace, IoT & Analytics, Material Handling, Vacuum Processing, and SPM & Automation.',
};

export default function ProductEngineeringPage() {
  return (
    <>
      <TopHeader />

      <main>
        <section
          className="slide-matrix-section"
          id="product-design-development"
          style={{ minHeight: 'calc(100vh - 92px)', borderTop: 'none' }}
        >
          <div className="matrix-top-bar reveal">
            <h1 className="matrix-section-title">
              Product Design and Development
            </h1>
            <Link
              href="/"
              style={{
                fontSize: '14px',
                fontWeight: 700,
                color: '#165BBE',
              }}
            >
              &larr; Back to Home
            </Link>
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
      </main>
    </>
  );
}
