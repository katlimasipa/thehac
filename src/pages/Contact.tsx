import { ArrowUpRight } from "lucide-react";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <>
      <section className="page-intro">
        <div className="page-width">
          <h1>Get in touch</h1>
          <p>Tell us about your accounting or compliance needs.</p>
        </div>
      </section>
      <section className="section-space">
        <div className="page-width contact-layout" data-reveal>
          <aside className="contact-details">
            <h2>Contact details</h2>
            <div><h3>Email</h3><a href="mailto:info.thehacco@gmail.com">info.thehacco@gmail.com</a></div>
            <div><h3>Call</h3><a href="tel:+27633816727">+27 63 381 6727</a></div>
            <div><h3>WhatsApp</h3><a href="https://wa.me/27633816727" target="_blank" rel="noopener noreferrer">Message us <ArrowUpRight size={15} aria-hidden="true" /></a></div>
            <div><h3>Business hours</h3><p>Monday to Friday, 9 am–5 pm</p></div>
          </aside>
          <div className="form-panel">
            <h2>Send an enquiry</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
