import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './BioPage.scss';

export function BioPage() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = `${t('menu.bio', 'Bio / CV')} | Tiago Fazito`;
  }, [t]);

  const sections = t('bioPage.sections', { returnObjects: true }) || [];
  const introParagraphs = t('bioPage.intro', { returnObjects: true }) || [];

  return (
    <main className="bio-page">
      <div className="bio-container">
        <h1 className="bio-title">{t('bioPage.title', 'Bio / CV')}</h1>

        {Array.isArray(introParagraphs) && introParagraphs.length > 0 && (
          <section className="bio-intro">
            {introParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </section>
        )}

        <div className="bio-sections">
          {Array.isArray(sections) &&
            sections.map((section, sIdx) => (
              <section key={sIdx} className="cv-section">
                <h2 className="cv-section-title">{section.heading}</h2>
                <ul className="cv-list">
                  {section.items.map((item, iIdx) => (
                    <li key={iIdx} className="cv-item">
                      <span className="cv-year">{item.year}</span>
                      <div className="cv-content">
                        <p className="cv-main">
                          <span className="cv-item-title">{item.title}</span>
                          {item.details && (
                            <span className="cv-details"> — {item.details}</span>
                          )}
                        </p>

                        {Array.isArray(item.subitems) &&
                          item.subitems.length > 0 && (
                            <ul className="cv-sublist">
                              {item.subitems.map((sub, subIdx) => (
                                <li key={subIdx}>{sub}</li>
                              ))}
                            </ul>
                          )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
        </div>
      </div>
    </main>
  );
}
