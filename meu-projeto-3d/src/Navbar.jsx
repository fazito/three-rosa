import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LISTA_TRABALHOS } from "./worksCatalog";
import "./Navbar.scss";

export function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [dropdownAberto, setDropdownAberto] = useState(false);
  const { t, i18n } = useTranslation();
  const timeoutRef = useRef(null);

  const alternarMenu = () => setMenuAberto(!menuAberto);
  const mudarIdioma = (lng) => i18n.changeLanguage(lng);

  const abrirDropdown = () => {
    if (window.innerWidth <= 768) return; // Evita duplo disparo no toque mobile
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownAberto(true);
  };

  const fecharDropdown = () => {
    if (window.innerWidth <= 768) return;
    timeoutRef.current = setTimeout(() => {
      setDropdownAberto(false);
    }, 200);
  };

  const alternarDropdown = (e) => {
    e.stopPropagation();
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownAberto((prev) => !prev);
  };

  useEffect(() => {
    document.body.style.overflow = menuAberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuAberto]);

  const fecharTudo = () => {
    setMenuAberto(false);
    setDropdownAberto(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-brand-group">
        <Link to="/" className="nav-logo-text" onClick={fecharTudo}>
          TIAGO FAZITO
        </Link>

        <div className="lang-switcher">
          <button
            className={i18n.language.startsWith("pt") ? "active" : ""}
            onClick={() => mudarIdioma("pt")}
          >
            PT
          </button>
          <button
            className={i18n.language.startsWith("fr") ? "active" : ""}
            onClick={() => mudarIdioma("fr")}
          >
            FR
          </button>
          <button
            className={i18n.language.startsWith("en") ? "active" : ""}
            onClick={() => mudarIdioma("en")}
          >
            EN
          </button>
        </div>
      </div>

      <button className="menu-burger-btn" onClick={alternarMenu}>
        {menuAberto ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuAberto ? "mobile-aberto" : ""}`}>
        <div
          className="dropdown-container"
          onMouseEnter={abrirDropdown}
          onMouseLeave={fecharDropdown}
        >
          <button
            type="button"
            className={`dropdown-trigger-btn ${dropdownAberto ? "ativo-mobile" : ""}`}
            onClick={alternarDropdown}
          >
            {t("menu.works.main")}{" "}
            <span className="arrow-icon">{dropdownAberto ? "▲" : "▼"}</span>
          </button>

          <div className={`dropdown-menu ${dropdownAberto ? "show" : ""}`}>
            {LISTA_TRABALHOS.map((item) => (
              <Link
                key={item.id}
                to={`/trabalhos/${item.slug}`}
                onClick={fecharTudo}
              >
                {t(`menu.works.${item.id}`)}
              </Link>
            ))}
          </div>
        </div>

        <Link to="/exposicoes" onClick={fecharTudo}>
          {t("menu.exhibitions")}
        </Link>
        <Link to="/bio" onClick={fecharTudo}>
          {t("menu.bio")}
        </Link>
        <Link to="/textos" onClick={fecharTudo}>
          {t("menu.texts")}
        </Link>
        <Link to="/contato" className="nav-btn-destaque" onClick={fecharTudo}>
          {t("menu.contact")}
        </Link>
      </div>
    </nav>
  );
}
