import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" aria-label="Havenworth & Co. home">
              <img className="logo-light" src="/havenworth-wordmark.webp" width="860" height="166" alt="Havenworth & Co. — A safe haven for your business." />
              <img className="logo-dark" src="/havenworth-wordmark-dark.png" width="860" height="166" alt="" />
            </Link>
            <p>Havenworth And Company</p>
          </div>
          <div className="footer-column">
            <h2>Navigate</h2>
            <Link to="/services">Services</Link>
            <Link to="/about">About us</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-column">
            <h2>Contact</h2>
            <a href="tel:+27633816727">+27 63 381 6727</a>
            <a href="mailto:info.thehacco@gmail.com">info.thehacco@gmail.com</a>
            <span>Mon–Fri, 9 am–5 pm</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Havenworth And Company</span>
          <a href="https://architeq.co.za" target="_blank" rel="noopener noreferrer">Architeq Web Agency</a>
        </div>
      </div>
    </footer>
  );
}
