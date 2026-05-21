import { useState } from "react";
import { Camera, MapPin, PlayCircle } from "lucide-react";
import { territory } from "../data/content";
import type { InterestId } from "../data/content";
import { assets } from "../data/assets";
import { media } from "../data/media";
import { SmartImage } from "./SmartImage";
import { VideoModal } from "./media/VideoModal";
import { Reveal } from "./motion/Reveal";
import { trackCTAClick, trackVideoOpen } from "../lib/analytics";

type TerritoryProps = {
  onSelectInterest?: (interest: InterestId) => void;
};

export function Territory({ onSelectInterest }: TerritoryProps) {
  const [open, setOpen] = useState(false);

  return (
    <section className="section territory-section" id="territory">
      <div className="container territory-layout">
        <div className="territory-copy">
          <p className="eyebrow">{territory.title}</p>
          <h2>{territory.headline}</h2>
          <p>{territory.text}</p>
          <ul className="territory-highlights">
            {territory.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="territory-actions">
            <a
              className="button button--primary"
              href="#booking"
              onClick={() => {
                onSelectInterest?.("outgoing-game");
                trackCTAClick({ place: "territory_outgoing" });
              }}
            >
              {territory.cta} →
            </a>
            <button
              className="territory-video-link"
              type="button"
              onClick={() => {
                trackVideoOpen({ place: "tournament_example" });
                setOpen(true);
              }}
            >
              <PlayCircle size={20} />
              {territory.videoCta}
            </button>
          </div>
        </div>
        <div className="territory-collage" aria-label="Фото виїзної лазертаг-гри">
          <Reveal className="panorama" delay={0.05}>
            <SmartImage
              src={assets.territoryMain}
              alt="Виїзна лазертаг-гра для школярів на відкритому майданчику"
              fallbackLabel="виїзна лазертаг-гра"
              loading="lazy"
              width={1500}
              height={1000}
            />
            <div className="panorama-caption">
              <MapPin size={30} />
              <span>виїзний формат на локації замовника</span>
            </div>
          </Reveal>
          {territory.images.slice(0, 2).map((item, index) => (
            <Reveal className={`polaroid polaroid--${index + 1}`} delay={0.12 + index * 0.08} key={item.label}>
              <figure>
                <div>
                  <SmartImage
                    src={item.image}
                    alt={item.label}
                    fallbackLabel={item.label}
                    loading="lazy"
                    width={900}
                    height={600}
                  />
                  <Camera size={22} />
                </div>
                <figcaption>{item.label}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
      <VideoModal open={open} url={media.youtube[1]} title="Приклад активної гри від першої особи" onClose={() => setOpen(false)} />
    </section>
  );
}
