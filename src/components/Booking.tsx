import { CalendarCheck, MapPinned, Phone, UsersRound } from "lucide-react";
import { booking, contacts, outgoingGames, packages } from "../data/content";
import type { InterestId, PackageId } from "../data/content";
import { Reveal } from "./motion/Reveal";
import { trackCTAClick } from "../lib/analytics";

type BookingProps = {
  selectedPackage?: PackageId;
  selectedInterest?: InterestId | null;
};

export function Booking({ selectedPackage = "top", selectedInterest = null }: BookingProps) {
  const packageData = packages.find((item) => item.id === selectedPackage)
    ?? packages.find((item) => item.id === "top") ?? packages[0];

  function trackPhoneClick() {
    trackCTAClick({
      source: "booking",
      action: "phone_click",
      packageId: packageData.id,
      interest: selectedInterest ?? undefined,
    });
  }

  return (
    <section className="booking-section" id="booking">
      <div className="container booking-grid">
        <div className="booking-copy">
          <p className="eyebrow eyebrow--light">Бронювання</p>
          <h2>
            <span>Забронюйте</span>
            <span>дату <mark>для класу</mark></span>
          </h2>
          <p>{booking.text}</p>
          <div className="school-trust">
            <span /><span /><span />
            <strong>{booking.trustLine}</strong>
          </div>
          <div className="booking-mini">
            <UsersRound size={22} />
            <span>пакет під клас</span>
            <CalendarCheck size={22} />
            <span>дата за домовленістю</span>
            <MapPinned size={22} />
            <span>локація або виїзний формат</span>
          </div>
        </div>
        <Reveal className="booking-form-wrap" delay={0.1} direction="right">
          <div className="booking-form booking-call">
            <div className="booking-sticker">{booking.sticker}</div>
            <div className="booking-package-summary" aria-live="polite">
              <span>Обраний пакет</span>
              <strong>{packageData.name} — {packageData.price} / {packageData.unit}</strong>
              {selectedInterest === outgoingGames.id ? (
                <>
                  <span>Додатково</span>
                  <strong>{outgoingGames.interestLabel}</strong>
                </>
              ) : null}
            </div>
            <p>{booking.callText}</p>
            <a className="button button--primary button--wide" href={contacts.phoneHref} onClick={trackPhoneClick}>
              <Phone size={20} aria-hidden="true" />
              <span>Зателефонувати для бронювання</span>
            </a>
            <p className="booking-phone-number">{contacts.phone}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
