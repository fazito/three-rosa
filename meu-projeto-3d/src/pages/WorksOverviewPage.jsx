import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { WORKS_CATALOG } from '../worksCatalog';
import './WorksOverviewPage.scss';

export default function WorksOverviewPage() {
  const { t } = useTranslation();
  const statement = t('worksOverview.statement', { returnObjects: true }) || [];

  return (
    <main className="works-overview-page">
      <div className="works-overview-container">
        <header className="works-overview-header">
          <h1 className="works-overview-title">{t('worksOverview.title')}</h1>
        </header>

        <section className="works-grid" aria-label={t('worksOverview.title')}>
          {WORKS_CATALOG.map((work) => {
            const title = t(`worksData.${work.dataKey}.title`, {
              defaultValue: t(`menu.works.${work.menuKey}`)
            });

            return (
              <Link
                key={work.slug}
                to={`/trabalhos/${work.slug}`}
                className="work-card"
              >
                <div className="work-card-thumb">
                  <img
                    src={work.cover}
                    alt={title}
                    loading="lazy"
                  />
                </div>
                <div className="work-card-meta">
                  <h2 className="work-card-title">{title}</h2>
                  <span className="work-card-year">{work.year}</span>
                </div>
              </Link>
            );
          })}
        </section>

        {Array.isArray(statement) && statement.length > 0 && (
          <section className="works-overview-statement-section">
            <div className="works-overview-statement">
              {statement.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
