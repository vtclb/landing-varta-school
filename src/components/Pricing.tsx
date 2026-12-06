import { ArrowRight, Clock, UsersRound } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { packages, pricingIntro, pricingNote } from "../data/content";
import type { PackageId } from "../data/content";
import { trackCTAClick, trackPackageSelect } from "../lib/analytics";

type PricingProps = {
  selectedPackage?: PackageId;
  onSelectPackage?: (packageId: PackageId) => void;
};

export function Pricing({ selectedPackage = "top", onSelectPackage }: PricingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="pricing-section pricing-v2-section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="pricing-v2-heading">
          <div>
            <p className="eyebrow">{pricingIntro.eyebrow}</p>
            <h2 id="pricing-title">{pricingIntro.title}</h2>
          </div>
          <p>{pricingIntro.subtitle}</p>
        </div>

        <div className="pricing-v2-grid">
          {packages.map((item, index) => {
            const active = selectedPackage === item.id;
            return (
              <motion.article
                className={`package-v2-card ${item.featured ? "package-v2-card--featured" : ""} ${
                  active ? "is-selected" : ""
                }`}
                key={item.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.42, delay: index * 0.08 }}
              >
                <div className="package-v2-topline">
                  <span className="package-v2-number">{String(index + 1).padStart(2, "0")}</span>
                  {item.badge ? <strong>{item.badge}</strong> : <small>{item.label}</small>}
                </div>
                <h3>{item.name}</h3>
                <p className="package-v2-title">{item.label}</p>
                <div className="package-v2-price">
                  {item.price}
                  <span>/ {item.unit}</span>
                </div>
                <div className="package-v2-meta">
                  <span>
                    <Clock size={17} />
                    {item.duration}
                  </span>
                  <span>
                    <UsersRound size={17} />
                    {item.minParticipants}
                  </span>
                </div>
                <p className="package-v2-summary">{item.bestFor}</p>
                <ul>
                  {item.includes.map((include) => (
                    <li key={include}>{include}</li>
                  ))}
                </ul>
                <a
                  href="#booking"
                  className={item.featured ? "package-v2-cta package-v2-cta--primary" : "package-v2-cta"}
                  onClick={() => {
                    onSelectPackage?.(item.id);
                    trackPackageSelect({ id: item.id, name: item.name, price: item.priceValue });
                    trackCTAClick({ place: `pricing_${item.id}` });
                  }}
                  aria-label={`Обрати пакет ${item.name}`}
                >
                  {active ? "Обрано для бронювання" : item.cta} <ArrowRight size={18} />
                </a>
              </motion.article>
            );
          })}
        </div>
        <p className="pricing-note">{pricingNote}</p>
      </div>
    </section>
  );
}
