import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import HeroArtwork from "../components/HeroArtwork";
import ServiceArtwork, { type ServiceKind } from "../components/ServiceArtwork";
import { services } from "../services";

const highlights = [
  { label: "Bookkeeping", id: "bookkeeping", caption: "Records & reporting" },
  { label: "Payroll", id: "payroll", caption: "People & submissions" },
  { label: "Tax", id: "tax", caption: "Returns & guidance" },
  { label: "Compliance", id: "registration", caption: "Registrations & filings" },
] satisfies { label: string; id: ServiceKind; caption: string }[];

function trackCardPointer(event: PointerEvent<HTMLButtonElement>) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--pointer-x", String((event.clientX - bounds.left) / bounds.width - 0.5));
  event.currentTarget.style.setProperty("--pointer-y", String((event.clientY - bounds.top) / bounds.height - 0.5));
}

function resetCardPointer(event: PointerEvent<HTMLButtonElement>) {
  event.currentTarget.style.removeProperty("--pointer-x");
  event.currentTarget.style.removeProperty("--pointer-y");
}

function AboutArtwork() {
  return (
    <svg className="about-artwork" viewBox="0 0 400 170" fill="none" aria-hidden="true">
      {Array.from({ length: 13 }, (_, index) => (
        <path key={index} d={`M${8 + index * 8} 162 Q${112 + index * 6} ${4 + index * 5} 392 ${18 + index * 10}`}
          stroke={index === 0 ? "#e2bd70" : "#8cae85"} strokeOpacity={index === 0 ? 1 : 0.55} strokeWidth={index === 0 ? 2 : 1} />
      ))}
    </svg>
  );
}

function PreviewArtwork() {
  return (
    <svg className="preview-artwork" viewBox="0 0 400 220" fill="none" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => (
        <path key={index} d={`M${100 + index * 12} -20 L${290 + index * 12} 220`}
          stroke={index === 0 ? "#e2bd70" : "#a2bf99"} strokeOpacity=".65" />
      ))}
    </svg>
  );
}

export default function Index() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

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
      <section className="home-hero" data-scroll-scene>
        <div className="hero-art" aria-hidden="true">
          <HeroArtwork />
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
          <div className="services-heading" data-reveal>
            <h2>A complete range of financial services.</h2>
            <p>Choose a service to explore how Havenworth & Co. can support your business.</p>
          </div>
          <div className="service-tabs" role="tablist" aria-label="Financial services" data-reveal>
            {highlights.map(({ label, id, caption }, index) => (
              <button key={id} type="button" role="tab" id={"tab-" + id}
                className="service-card" data-kind={id} data-scroll-scene aria-label={label}
                ref={element => { tabs.current[index] = element; }}
                aria-selected={active === index} aria-controls="service-preview"
                tabIndex={active === index ? 0 : -1}
                onPointerMove={trackCardPointer} onPointerLeave={resetCardPointer}
                onKeyDown={navigateTabs} onClick={() => setActive(index)}>
                <span className="service-card-art"><ServiceArtwork kind={id} /></span>
                <span className="service-card-label">
                  <span><strong>{label}</strong><small>{caption}</small></span>
                  <span className="card-arrow"><ArrowDownRight size={19} aria-hidden="true" /></span>
                </span>
              </button>
            ))}
          </div>
          <div className="service-preview" id="service-preview" role="tabpanel" data-scroll-scene
            aria-labelledby={"tab-" + highlights[active].id} tabIndex={0}>
            <PreviewArtwork />
            {highlights.map(({ id }, index) => {
              const service = services.find(item => item.id === id)!;
              const selected = index === active;
              return (
                <div key={id} className={"preview-content" + (selected ? " is-active" : "")} aria-hidden={!selected}>
                  <div className="preview-copy">
                    <h3>{service.title}</h3>
                    <p>{service.content}</p>
                    <Link className="text-link" to={"/services#" + service.id} tabIndex={selected ? 0 : -1}>Explore this service <ArrowRight size={18} aria-hidden="true" /></Link>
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
              );
            })}
          </div>
          <div className="all-services-link">
            <Link className="text-link" to="/services">View all services <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section className="about-band" data-scroll-scene>
        <div className="page-width band-inner">
          <div data-reveal><h2>About the firm</h2><AboutArtwork /></div>
          <div data-reveal>
            <p>Havenworth & Co. is a South African financial services firm focused on making accounting and compliance understandable and accessible.</p>
            <Link className="text-link" to="/about">Learn more about us <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
