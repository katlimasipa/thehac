import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function PageMotion() {
  const { pathname } = useLocation();
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let observer: IntersectionObserver | undefined;
    let scenes: HTMLElement[] = [];
    let reveals: HTMLElement[] = [];

    const update = () => {
      frame = 0;
      const available = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = available > 0 ? Math.max(0, Math.min(1, window.scrollY / available)) : 0;
      if (progress.current) progress.current.style.transform = "scaleX(" + fraction + ")";
      const positions = scenes.map(scene => ({ scene, rect: scene.getBoundingClientRect() }));
      for (const { scene, rect } of positions) {
        if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
        const value = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
        scene.style.setProperty("--scene-progress", String(value));
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const reset = () => {
      observer?.disconnect();
      observer = undefined;
      reveals.forEach(element => element.classList.remove("reveal-pending", "reveal-in"));
      scenes.forEach(element => element.style.removeProperty("--scene-progress"));
      reveals = [];
      scenes = [];
    };
    const configure = () => {
      reset();
      if (preference.matches) {
        if (progress.current) progress.current.style.transform = "scaleX(0)";
        return;
      }
      scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-scene]"));
      reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const element = entry.target as HTMLElement;
            element.classList.remove("reveal-pending");
            element.classList.add("reveal-in");
            observer?.unobserve(element);
          }
        }, { threshold: 0.08 });
        for (const element of reveals) {
          if (element.getBoundingClientRect().top > window.innerHeight + 24) {
            element.classList.add("reveal-pending");
            observer.observe(element);
          }
        }
      }
      schedule();
    };
    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const pending = event.target.closest(".reveal-pending");
      if (pending) {
        pending.classList.remove("reveal-pending");
        observer?.unobserve(pending);
      }
    };

    configure();
    const layoutObserver = "ResizeObserver" in window ? new ResizeObserver(schedule) : undefined;
    layoutObserver?.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", configure);
    document.addEventListener("focusin", revealFocused);
    return () => {
      reset();
      layoutObserver?.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", configure);
      document.removeEventListener("focusin", revealFocused);
    };
  }, [pathname]);

  return <div className="reading-progress" ref={progress} aria-hidden="true" />;
}
