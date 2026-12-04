import { useState, useEffect, useRef } from "react";

export default function SkillPanel() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const skills = [
    {
      name: "Data Science & AI",
      tag: "Python · ML",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
    },
    {
      name: "Sains Iklim & Cuaca",
      tag: "Meteorologi",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        </svg>
      ),
    },
    {
      name: "Hidrologi Pertanian",
      tag: "Agroklimat",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      ),
    },
    {
      name: "Pemetaan Spasial & GIS",
      tag: "Analisis DAS",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
          <line x1="9" y1="3" x2="9" y2="18" />
          <line x1="15" y1="6" x2="15" y2="21" />
        </svg>
      ),
    },
  ];

  return (
    <div className="skill-panel" ref={ref}>
      <div className="skill-panel-head">
        <div className="skill-panel-title">
          FOKUS KEAHLIAN
        </div>
      </div>
      <div className="skill-orbs">
        {skills.map((s, i) => (
          <div
            key={s.name}
            className={"skill-orb" + (activeIdx === i ? " active" : "")}
            onMouseEnter={() => setActiveIdx(i)}
          >
            <span className="skill-orb-icon">{s.icon}</span>
            <div className="skill-orb-name">{s.name}</div>
            <div className="skill-orb-pct">
              <span className="skill-orb-pct-val">{s.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
