import { assets } from "../data/assets";
import { SmartImage } from "./SmartImage";

const aboutFacts = [
  {
    value: "10+ років",
    label: "організації активних заходів",
  },
  {
    value: "Івано-Франківськ / область / Україна",
    label: "працюємо з різними форматами подій",
  },
  {
    value: "Освіта і молодь",
    label: "співпраця з Департаментом освіти та молоді",
  },
  {
    value: "Факультативний курс",
    label: "розроблена програма з лазертагу для школярів",
  },
  {
    value: "Тренінги й семінари",
    label: "проводимо навчальні та командні формати",
  },
  {
    value: "Школи й табори",
    label: "адаптуємо сценарій під групу",
  },
];

export function AboutClub() {
  return (
    <section className="section about-club-section" id="about">
      <div className="container about-club">
        <div className="about-club__copy">
          <p className="eyebrow">Про нас</p>
          <h2>Понад 10 років організовуємо активні заходи</h2>
          <p>
            Клуб активного відпочинку LASERTAG працює в Івано-Франківську, області та інших містах
            України. Організовуємо програми для шкіл, молодіжних груп, таборів і подій різного
            формату.
          </p>
        </div>

        <div className="about-club__media" aria-label="Фото з програм LASERTAG">
          <SmartImage
            src={assets.heroSmall1}
            alt="Лазертаг для школярів під час активної програми"
            fallbackLabel="лазертаг для школярів"
            loading="lazy"
            width={720}
            height={520}
          />
          <SmartImage
            src={assets.heroGroup}
            alt="Командна гра для класу на шкільному випускному"
            fallbackLabel="командна гра"
            loading="lazy"
            width={520}
            height={360}
          />
          <SmartImage
            src={assets.quotePlayer}
            alt="Учасники програми після гри"
            fallbackLabel="учасники програми"
            loading="lazy"
            width={520}
            height={360}
          />
        </div>

        <div className="about-club__facts" aria-label="Факти про організатора">
          {aboutFacts.map((item) => (
            <article className="about-club__fact" key={item.value}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
