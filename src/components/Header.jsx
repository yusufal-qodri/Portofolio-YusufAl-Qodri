import { useState, useEffect } from "react";
import { useScrollSpy } from "../hooks.js";
import MagneticButton from "./MagneticButton.jsx";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useScrollSpy(["home", "about", "work", "experience", "certificates", "contact"]);
  const links = [
    { id: "home", label: "Beranda" },
    { id: "about", label: "Tentang Saya" },
    { id: "work", label: "Proyek" },
    { id: "experience", label: "Pengalaman" },
    { id: "certificates", label: "Sertifikat" },
    { id: "contact", label: "Kontak" },
  ];
  const onJump = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <nav className="nav">
      <a
        href="#home"
        className="nav-brand"
        onClick={(e) => onJump(e, "home")}
      >
        <span className="nav-brand-dot" />
        Yusuf
      </a>
      <div className="nav-links">
        {links.map((l) => (
          <a
            key={l.id}
            href={"#" + l.id}
            className={"nav-link" + (active === l.id ? " active" : "")}
            onClick={(e) => onJump(e, l.id)}
          >
            {l.label}
          </a>
        ))}
      </div>
      <div className="nav-right">
        <MagneticButton strength={0.3}>
          <a
            href="#contact"
            className="btn primary nav-cta"
            onClick={(e) => onJump(e, "contact")}
          >
            Hubungi Saya <span className="btn-arrow">→</span>
          </a>
        </MagneticButton>
        <button
          type="button"
          className={"nav-toggle" + (menuOpen ? " is-open" : "")}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className="nav-toggle-bars" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="nav-toggle-label">{menuOpen ? "Tutup" : "Menu"}</span>
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu" role="region" aria-label="Menu navigasi mobile">
          {links.map((l) => (
            <a
              key={l.id}
              href={"#" + l.id}
              className={"mobile-menu-link" + (active === l.id ? " active" : "")}
              onClick={(e) => onJump(e, l.id)}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
