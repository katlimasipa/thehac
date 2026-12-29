import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="page-intro">
      <div className="page-width">
        <h1>Page not found</h1>
        <p>The page you are looking for may have moved.</p>
        <Link className="button" to="/">Return home <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
