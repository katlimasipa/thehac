import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ThankYou() {
  return (
    <section className="page-intro">
      <div className="page-width">
        <h1>Thank you</h1>
        <p>We appreciate your interest in Havenworth & Co.</p>
        <Link className="button" to="/">Return home <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
