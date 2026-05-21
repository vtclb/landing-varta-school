import { Camera, Flag, ShieldCheck, Target, UsersRound } from "lucide-react";

const programSteps = [
  {
    title: "Збір і інструктаж",
    text: "Пояснюємо правила, безпеку і план програми.",
    icon: ShieldCheck,
  },
  {
    title: "Команди",
    text: "Ділимо учасників на групи та запускаємо перший раунд.",
    icon: UsersRound,
  },
  {
    title: "Лазертаг",
    text: "Проводимо гру або турнір залежно від пакета.",
    icon: Target,
    main: true,
  },
  {
    title: "Тир і завдання",
    text: "У Топ / Максимум додаються тир і командні активності.",
    icon: Flag,
  },
  {
    title: "Фінал",
    text: "Фото, підсумки та відпочинок, якщо це передбачено пакетом.",
    icon: Camera,
  },
];

export function DayRoute() {
  return (
    <section className="section route-section program-flow" id="route">
      <div className="container program-flow__layout">
        <div className="program-flow__intro">
          <p className="eyebrow">Сценарій</p>
          <h2>Як проходить випускний</h2>
          <p>Від збору класу до фіналу — зрозумілий сценарій без зайвих пауз.</p>
          <span className="program-flow__chip">1,5-3 години · залежить від пакета</span>
        </div>

        <div className="program-flow__panel" aria-label="Сценарій лазертаг-випускного">
          <div className="program-flow__line" aria-hidden="true" />
          <div className="program-flow__steps">
            {programSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article key={step.title} className={`program-step program-step-reveal ${step.main ? "program-step--main" : ""}`}>
                  <span className="program-step__number">{String(index + 1).padStart(2, "0")}</span>
                  <Icon size={22} />
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              );
            })}
          </div>
          <p className="program-flow__note">
            Точний сценарій погоджуємо під кількість учасників, вік і обраний пакет.
          </p>
        </div>
      </div>
    </section>
  );
}
