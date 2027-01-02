import {
  ArrowUpRight, BadgeCheck, Building2, CalendarCheck, ClipboardList, FileCheck2,
  FileText, HardHat, Landmark, ReceiptText, Ship, ShieldCheck, UsersRound, BookOpenText,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { services } from "../services";

const serviceArt = {
  bookkeeping: { icon: BookOpenText, tone: "forest" },
  payroll: { icon: UsersRound, tone: "sage" },
  registration: { icon: Building2, tone: "gold" },
  "annual-returns": { icon: CalendarCheck, tone: "sage" },
  vat: { icon: ReceiptText, tone: "gold" },
  "paye-uif": { icon: BadgeCheck, tone: "forest" },
  tax: { icon: Landmark, tone: "gold" },
  compliance: { icon: ShieldCheck, tone: "forest" },
  coida: { icon: HardHat, tone: "sage" },
  customs: { icon: Ship, tone: "forest" },
  csd: { icon: ClipboardList, tone: "sage" },
  sars: { icon: FileCheck2, tone: "gold" },
};

function ServiceCardArt({ id, index }: { id: string, index: number }) {
  const art = serviceArt[id as keyof typeof serviceArt] ?? { icon: FileText, tone: "sage" };
  const Icon = art.icon;
  return (
    <div className="service-tile-art" data-tone={art.tone} aria-hidden="true">
      <span className="service-tile-icon"><Icon size={34} strokeWidth={1.5} /></span>
      <svg className="service-tile-lines" viewBox="0 0 220 110" preserveAspectRatio="xMaxYMid slice" fill="none">
        {Array.from({ length: 9 }, (_, line) => (
          <path key={line} d={index % 2 === 0
            ? `M${12 + line * 12} 120 Q${75 + line * 9} ${8 + line * 3} 235 ${-8 + line * 12}`
            : `M${20 + line * 14} -12 L${112 + line * 12} 122`}
            stroke="currentColor" strokeWidth={line === 0 ? 1.8 : 1} />
        ))}
      </svg>
    </div>
  );
}

export default function Services() {
  const { hash } = useLocation();
  const requestedId = hash.slice(1);
  const orderedServices = [
    ...services.filter(service => service.id === requestedId),
    ...services.filter(service => service.id !== requestedId),
  ];
  return (
    <>
      <section className="page-intro">
        <div className="page-width">
          <h1>Our services</h1>
          <p>Accounting, tax, payroll and business compliance services tailored to your needs.</p>
        </div>
      </section>
      <section className="section-space">
        <div className="page-width service-tile-grid">
          {orderedServices.map(({ id, title, content, features }, index) => (
            <article className="service-tile" id={id} key={id} data-reveal>
              <ServiceCardArt id={id} index={index} />
              <div className="service-tile-body">
                <h2>{title}</h2>
                <p>{content}</p>
                <div className="service-tile-includes">
                  <h3>What’s included</h3>
                  <ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                </div>
                <Link className="service-tile-link" to={`/contact?service=${encodeURIComponent(title)}`}>
                  Enquire about this service <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
