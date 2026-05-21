import { useEffect, useState } from "react";

export function StickyCTA() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const booking = document.getElementById("booking");
    const hero = document.getElementById("top");
    const pricing = document.getElementById("pricing");
    const route = document.getElementById("route");
    const about = document.getElementById("about");
    const territory = document.getElementById("territory");
    const trust = document.getElementById("trust");
    const faq = document.getElementById("faq");
    if (!booking || !hero) return undefined;

    const state = {
      booking: false,
      hero: true,
      pricing: false,
      route: false,
      about: false,
      territory: false,
      trust: false,
      faq: false,
    };
    const update = () =>
      setHidden(
        state.booking ||
          state.hero ||
          state.pricing ||
          state.route ||
          state.about ||
          state.territory ||
          state.trust ||
          state.faq,
      );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === booking) state.booking = entry.isIntersecting;
          if (entry.target === hero) state.hero = entry.isIntersecting;
          if (entry.target === pricing) state.pricing = entry.isIntersecting;
          if (entry.target === route) state.route = entry.isIntersecting;
          if (entry.target === about) state.about = entry.isIntersecting;
          if (entry.target === territory) state.territory = entry.isIntersecting;
          if (entry.target === trust) state.trust = entry.isIntersecting;
          if (entry.target === faq) state.faq = entry.isIntersecting;
        }
        update();
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0.08 },
    );
    observer.observe(booking);
    observer.observe(hero);
    if (pricing) observer.observe(pricing);
    if (route) observer.observe(route);
    if (about) observer.observe(about);
    if (territory) observer.observe(territory);
    if (trust) observer.observe(trust);
    if (faq) observer.observe(faq);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky-cta" aria-label="Швидка дія" data-hidden={hidden}>
      <a href="#booking">Підібрати програму</a>
    </div>
  );
}
