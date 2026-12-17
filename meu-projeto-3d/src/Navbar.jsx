import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
//import { LISTA_TRABALHOS } from "./worksCatalog";
import { WORKS_CATALOG } from './worksCatalog';
import "./Navbar.scss";

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [menuAberto, setMenuAberto] = useState(false);
  const [dropdownAberto, setDropdownAberto] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const fecharMenus = () => {
    setMenuAberto(false);
    setDropdownAberto(false);
  };

  const handleWorksTriggerClick = () => {
    if (window.innerWidth <= 768) {
      setDropdownAberto((prev) => !prev);
    } else {
      fecharMenus();
      navigate('/trabalhos');
    }
  };

  useEffect(() => {
    if (menuAberto) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuAberto]);

  return (
    <header className="navbar">
      <div className="nav-brand-group">
        <Link to="/" className="nav-logo-text" onClick={fecharMenus}>
          TIAGO FAZITO
        </Link>
        <div className="lang-switcher">
          <button onClick={() => changeLanguage('pt')} className={i18n.language === 'pt' ? 'active' : ''}>PT</button>
          <button onClick={() => changeLanguage('fr')} className={i18n.language === 'fr' ? 'active' : ''}>FR</button>
          <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'active' : ''}>EN</button>
        </div>
      </div>

      <button
        className="menu-burger-btn"
        onClick={() => setMenuAberto(!menuAberto)}
        aria-label="Menu"
      >
        {menuAberto ? '✕' : '☰'}
      </button>

      <nav className={`nav-links ${menuAberto ? 'mobile-aberto' : ''}`}>
        <div
          className="dropdown-container"
          onMouseEnter={() => window.innerWidth > 768 && setDropdownAberto(true)}
          onMouseLeave={() => window.innerWidth > 768 && setDropdownAberto(false)}
        >
          <button
            type="button"
            className={`dropdown-trigger-btn ${dropdownAberto ? 'ativo-mobile' : ''}`}
            onClick={handleWorksTriggerClick}
          >
            {t('menu.works.main')}{' '}
            <span className="arrow-icon">{dropdownAberto ? '▲' : '▼'}</span>
          </button>

          <div className={`dropdown-menu ${dropdownAberto ? 'show' : ''}`}>
            <Link
              to="/trabalhos"
              onClick={fecharMenus}
              className={`dropdown-all-link ${location.pathname === '/trabalhos' ? 'active-link' : ''}`}
            >
              {t('menu.works.all')}
            </Link>

            {WORKS_CATALOG.map((work) => (
              <Link
                key={work.slug}
                to={`/trabalhos/${work.slug}`}
                onClick={fecharMenus}
                className={location.pathname === `/trabalhos/${work.slug}` ? 'active-link' : ''}
              >
                {t(`menu.works.${work.menuKey}`)}
              </Link>
            ))}
          </div>
        </div>

        <Link to="/exposicoes" onClick={fecharMenus}>{t('menu.exhibitions')}</Link>
        <Link to="/bio" onClick={fecharMenus}>{t('menu.bio')}</Link>
        <Link to="/textos" onClick={fecharMenus}>{t('menu.texts')}</Link>
        <Link to="/contato" className="nav-btn-destaque" onClick={fecharMenus}>
          {t('menu.contact')}
        </Link>
      </nav>
    </header>
  );
}

