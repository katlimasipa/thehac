import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../services";

export default function Services() {
  return (
    <>
      <section className="page-intro">
        <div className="page-width">
          <h1>Our services</h1>
          <p>Accounting, tax, payroll and business compliance services tailored to your needs.</p>
        </div>
      </section>
      <section className="section-space">
        <div className="page-width service-detail-list">
          {services.map(({ id, title, content, features }) => (
            <article className="service-detail" id={id} key={id} data-reveal>
              <div>
                <h2>{title}</h2>
                <p>{content}</p>
                <Link className="text-link" to={`/contact?service=${encodeURIComponent(title)}`}>
                  Enquire about this service <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
              <ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
