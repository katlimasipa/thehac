import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { services } from "../services";

export default function ContactForm() {
  const [params] = useSearchParams();
  const selected = params.get("service") ?? "";
  const [draft, setDraft] = useState("");
  const [service, setService] = useState(services.some(item => item.title === selected) ? selected : "");

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = service ? `Enquiry: ${service}` : "Havenworth & Co. consultation enquiry";
    const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nService: ${service || "General enquiry"}\n\n${message}`;
    const link = `mailto:info.thehacco@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(link);
    window.location.href = link;
  }

  return (
    <form className="contact-form" onSubmit={prepareEmail}>
      <div className="form-grid">
        <label>Full name <span aria-hidden="true">*</span>
          <input name="name" autoComplete="name" required placeholder="Your name" />
        </label>
        <label>Email address <span aria-hidden="true">*</span>
          <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
        </label>
        <label>Phone number <small>Optional</small>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+27" />
        </label>
        <label>Service <small>Optional</small>
          <select name="service" value={service} onChange={event => setService(event.target.value)}>
            <option value="">Select a service</option>
            {services.map(item => <option key={item.id} value={item.title}>{item.title}</option>)}
          </select>
        </label>
      </div>
      <label>Message <span aria-hidden="true">*</span>
        <textarea name="message" rows={5} required placeholder="Tell us how we can help." />
      </label>
      <button className="button" type="submit">Open email app <ArrowUpRight size={18} aria-hidden="true" /></button>
      <p className="form-note">Your email app will open with your enquiry ready to send.</p>
      {draft && <p className="draft-notice" role="status"><Mail size={18} aria-hidden="true" /> Email draft prepared. <a href={draft}>Open it again</a> if needed.</p>}
    </form>
  );
}
