import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../services";

const highlights = [
  { label: "Bookkeeping", id: "bookkeeping" },
  { label: "Payroll", id: "payroll" },
  { label: "Tax", id: "tax" },
  { label: "Compliance", id: "registration" },
];

export default function Index() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const service = services.find(item => item.id === highlights[active].id)!;

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (active + 1) % highlights.length; break;
      case "ArrowLeft": next = (active + highlights.length - 1) % highlights.length; break;
      case "Home": next = 0; break;
      case "End": next = highlights.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      <section className="home-hero">
        <div className="hero-art" aria-hidden="true">
          <img src="/office-building.webp" alt="" width="1600" height="1199" fetchPriority="high" />
        </div>
        <div className="page-width hero-content">
          <div className="hero-copy">
            <h1>Accounting for<br />better business<br /><span>decisions.</span></h1>
            <p>Accounting, tax, payroll and compliance support for South African businesses.</p>
            <div className="hero-actions">
              <Link className="button" to="/contact">Book a consultation <ArrowUpRight size={18} aria-hidden="true" /></Link>
              <Link className="text-link" to="/services">Explore services <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
      <section className="home-services section-space">
        <div className="page-width">
          <div className="services-heading">
            <h2>A complete range of financial services.</h2>
            <p>Choose a service to explore how Havenworth & Co. can support your business.</p>
          </div>
          <div className="service-tabs" role="tablist" aria-label="Financial services">
            {highlights.map(({ label, id }, index) => (
              <button key={id} type="button" role="tab" id={"tab-" + id}
                ref={element => { tabs.current[index] = element; }}
                aria-selected={active === index} aria-controls="service-preview"
                tabIndex={active === index ? 0 : -1}
                onKeyDown={navigateTabs} onClick={() => setActive(index)}>{label}</button>
            ))}
          </div>
          <div className="service-preview" id="service-preview" role="tabpanel"
            aria-labelledby={"tab-" + highlights[active].id} tabIndex={0}>
            <div className="preview-copy">
              <h3>{service.title}</h3>
              <p>{service.content}</p>
              <Link className="text-link" to={"/services#" + service.id}>Explore this service <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <div className="preview-includes">
              <h4>What’s included</h4>
              <ul>
                {service.features.map(feature => (
                  <li key={feature}><Check size={17} aria-hidden="true" />{feature}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="all-services-link">
            <Link className="text-link" to="/services">View all services <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section className="about-band">
        <div className="page-width band-inner">
          <h2>About the firm</h2>
          <div>
            <p>Havenworth & Co. is a South African financial services firm focused on making accounting and compliance understandable and accessible.</p>
            <Link className="text-link" to="/about">Learn more about us <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
