import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { services } from "../services";
import ServiceSelect from "./ServiceSelect";

export default function ContactForm() {
  const [params] = useSearchParams();
  const selected = params.get("service") ?? "";
  const [draft, setDraft] = useState<{ url: string; channel: "email" | "whatsapp" } | null>(null);
  const [service, setService] = useState(services.some(item => item.title === selected) ? selected : "");

  function prepareEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = service ? `Enquiry: ${service}` : "Havenworth & Co. consultation enquiry";
    const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nService: ${service || "General enquiry"}\n\n${message}`;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (submitter?.value === "whatsapp") {
      const text = `Hello Havenworth & Co.,\n\n${body}`;
      const url = `https://wa.me/27633816727?text=${encodeURIComponent(text)}`;
      setDraft({ url, channel: "whatsapp" });
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      const url = `mailto:info.thehacco@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setDraft({ url, channel: "email" });
      window.location.href = url;
    }
  }

  return (
    <form className="contact-form" onSubmit={prepareEnquiry}>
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
        <ServiceSelect value={service} onChange={setService} />
      </div>
      <label>Message <span aria-hidden="true">*</span>
        <textarea name="message" rows={5} required placeholder="Tell us how we can help." />
      </label>
      <div className="contact-actions">
        <button className="button" type="submit" name="channel" value="email">Open email app <ArrowUpRight size={18} aria-hidden="true" /></button>
        <button className="button button-secondary" type="submit" name="channel" value="whatsapp"> <MessageCircle size={18} aria-hidden="true" /> Continue to WhatsApp</button>
      </div>
      <p className="form-note">Choose email or WhatsApp to review your enquiry before sending it.</p>
      {draft && (
        <p className="draft-notice" role="status">
          {draft.channel === "whatsapp" ? <MessageCircle size={18} aria-hidden="true" /> : <Mail size={18} aria-hidden="true" />}
          {draft.channel === "whatsapp" ? "WhatsApp message prepared." : "Email draft prepared."}
          <a href={draft.url} target={draft.channel === "whatsapp" ? "_blank" : undefined} rel={draft.channel === "whatsapp" ? "noopener noreferrer" : undefined}>Open it again</a> if needed.
        </p>
      )}
    </form>
  );
}
