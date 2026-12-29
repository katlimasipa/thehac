import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  ["Excellence", "We aim to provide professional, accurate financial support."],
  ["Integrity", "We value transparency in our business dealings."],
  ["Client focus", "We listen to clients and tailor our services to their needs."],
  ["Efficiency", "We understand the importance of timely work and clear communication."],
];

export default function About() {
  return (
    <>
      <section className="page-intro">
        <div className="page-width">
          <h1>About Havenworth & Co.</h1>
          <p>Havenworth And Company is a South African financial services firm supporting businesses of all sizes.</p>
        </div>
      </section>
      <section className="section-space">
        <div className="page-width editorial-grid" data-reveal>
          <h2>Our approach</h2>
          <div className="prose">
            <p>We believe every business deserves professional accounting support. Our team brings together finance, compliance and business advisory expertise to help clients navigate their obligations.</p>
            <p>Our focus is on making financial services accessible and building long-term relationships with our clients.</p>
          </div>
        </div>
      </section>
      <section className="section-space tinted-section">
        <div className="page-width editorial-grid" data-reveal>
          <h2>Our values</h2>
          <div className="value-list">
            {values.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="page-width editorial-grid" data-reveal>
          <h2>Who we support</h2>
          <div className="prose">
            <p>From startups setting up their financial systems to growing enterprises managing ongoing compliance, we support businesses at different stages.</p>
            <Link className="button" to="/contact">Get in touch <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
