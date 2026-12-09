import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './ScrollToTopButton.scss';

export function ScrollToTopButton() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = (e) => {
      const targetScroll =
        e?.target && e.target !== document && e.target.scrollTop
          ? e.target.scrollTop
          : 0;
      const currentScroll = Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0,
        targetScroll
      );

      setVisible(currentScroll > 300);
    };

    // O "true" (capture) detecta scroll tanto na janela quanto em divs internas com overflow
    window.addEventListener('scroll', handleScroll, true);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll, true);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.scrollTo({ top: 0, behavior: 'smooth' });

    // Caso o scroll esteja dentro de um container específico (ex: #root ou main)
    document.querySelectorAll('*').forEach((el) => {
      if (el.scrollTop > 0) {
        el.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  };

  const label = t('common.scrollToTop', 'Voltar ao topo');

  return (
    <button
      type="button"
      className={`scroll-to-top-btn ${visible ? 'is-visible' : ''}`}
      onClick={scrollToTop}
      aria-label={label}
      title={label}
    >
      ↑
    </button>
  );
}