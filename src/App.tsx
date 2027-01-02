import { useLayoutEffect, useRef } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import PageMotion from "./components/PageMotion";
import Index from "./pages/Index";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ThankYou from "./pages/ThankYou";
import NotFound from "./pages/NotFound";

function PageNavigation() {
  const { pathname, search, hash, key } = useLocation();
  const previousPath = useRef(pathname);
  useLayoutEffect(() => {
    const titles: Record<string, string> = {
      "/": "Accounting & Business Services",
      "/services": "Our Services",
      "/about": "About Us",
      "/contact": "Contact",
      "/thank-you": "Thank You",
    };
    document.title = `${titles[pathname] ?? "Page Not Found"} | Havenworth & Co.`;
    // Keep the skip link working when it targets the current page.
    if (hash !== "#main-content" || previousPath.current !== pathname) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    previousPath.current = pathname;
  }, [pathname, search, hash, key]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <PageNavigation />
      <PageMotion />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-shell">
        <NavBar />
        <main id="main-content">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
