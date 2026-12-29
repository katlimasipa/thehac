import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const highlights = [
  { title: "Bookkeeping", text: "Accurate records and monthly reporting.", id: "bookkeeping" },
  { title: "Payroll", text: "Payslips, deductions and employee submissions.", id: "payroll" },
  { title: "Tax submissions", text: "Individual and company tax support.", id: "tax" },
  { title: "Business compliance", text: "Registrations and statutory submissions.", id: "registration" },
];

function StructureFigure() {
  return (
    <figure className="structure-figure">
      <div className="figure-top" aria-hidden="true">
        <span>Havenworth & Co.</span><span>Drawing / H</span>
      </div>
      <img src="/structure-study.svg" alt="Isometric line drawing of a layered, H-shaped structure" width="620" height="450" />
      <figcaption><span>Structural study</span><span>Fig. 01</span></figcaption>
    </figure>
  );
}

export default function Index() {
  return (
    <>
      <section className="home-hero">
        <div className="page-width hero-grid">
          <div className="hero-copy">
            <h1>A clearer view<br /> <em>of your finances.</em></h1>
            <p>Accounting, tax, payroll and compliance support for South African businesses.</p>
            <div className="hero-actions">
              <Link className="button" to="/contact">Book a consultation <ArrowUpRight size={19} aria-hidden="true" /></Link>
              <Link className="text-link" to="/services">Explore services <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
          <StructureFigure />
        </div>
      </section>
      <section className="home-services section-space">
        <div className="page-width">
          <div className="section-heading">
            <h2>Our services</h2>
            <Link to="/services" className="text-link">View all services <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className="service-list">
            {highlights.map(({ title, text, id }) => (
              <Link className="service-row" to={`/services#${id}`} key={id}>
                <span><strong>{title}</strong><span className="row-description">{text}</span></span>
                <ArrowUpRight size={22} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="about-band">
        <div className="page-width band-inner">
          <h2>Professional support for businesses of every size.</h2>
          <div>
            <p>Havenworth & Co. is a South African financial services firm focused on making accounting and compliance understandable and accessible.</p>
            <Link className="text-link light-link" to="/about">About the firm <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
