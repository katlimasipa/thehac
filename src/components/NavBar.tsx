import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("havenworth-theme") === "dark");
  const { pathname } = useLocation();
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("havenworth-theme", dark ? "dark" : "light");
  }, [dark]);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <Link to="/" className="header-brand" aria-label="Havenworth & Co. home">
          <span className="header-logo-viewport">
            <img className="logo-light" src="/havenworth-header.png" width="1600" height="600" alt="Havenworth & Co." />
            <img className="logo-dark" src="/havenworth-header-dark.png" width="1600" height="600" alt="" />
          </span>
        </Link>
        <nav id="site-navigation" className={`site-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map(({ label, to }) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
              onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <Link to="/contact" className="button button-small" onClick={() => setOpen(false)}>
            Get in touch <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>
        <div className="header-tools">
          <button className="theme-toggle" type="button" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setDark(!dark)}>{dark ? <Sun size={19} /> : <Moon size={19} />}</button>
          <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
    </header>
  );
}
