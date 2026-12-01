import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CATALOGO_TRABALHOS, LISTA_TRABALHOS } from './worksCatalog';
import "./WorkPage.scss";

const BATCH_SIZE = 60;
const COMPACT_THRESHOLD = 30;

export function WorkPage() {
  const { slug } = useParams();
  return <WorkPageContent key={slug} slug={slug} />;
}

function WorkPageContent({ slug }) {
  const { t } = useTranslation();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const loadMoreRef = useRef(null);
  const touchStartX = useRef(null); // Guarda o ponto inicial do toque na tela

  const trabalho = CATALOGO_TRABALHOS[slug];
    // Filtra apenas os trabalhos que já existem no catálogo e encontra o anterior/próximo
  const trabalhosDisponiveis = LISTA_TRABALHOS.filter((item) => CATALOGO_TRABALHOS[item.slug]);
  const indiceAtual = trabalhosDisponiveis.findIndex((item) => item.slug === slug);
  const trabalhoAnterior = indiceAtual > 0 ? trabalhosDisponiveis[indiceAtual - 1] : null;
  const proximoTrabalho =
    indiceAtual !== -1 && indiceAtual < trabalhosDisponiveis.length - 1
      ? trabalhosDisponiveis[indiceAtual + 1]
      : null;

  const title = trabalho
    ? t(`worksData.${trabalho.key}.title`)
    : t(`menu.works.${slug}`, "Em breve");

  const media = trabalho?.media || [];
  const isCompactGrid = media.length > COMPACT_THRESHOLD;
  const visibleMedia = isCompactGrid ? media.slice(0, visibleCount) : media;
  const hasMore = isCompactGrid && visibleCount < media.length;

  const imagesOnly = media.filter((item) => item.type === "image");

  // 1. Atualiza scroll e título da página (SEO)
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${title} | Tiago Fazito`;
  }, [title]);

  // 2. Carregamento progressivo 100% automático ao rolar (sem botão)
  useEffect(() => {
    if (!hasMore || !loadMoreRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + BATCH_SIZE, media.length));
        }
      },
      { rootMargin: "600px" }, // Carrega o próximo lote 600px antes de chegar ao fim
    );

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasMore, media.length]);

  // 3. Navegação pelo teclado no Lightbox
  useEffect(() => {
    if (lightboxIndex === null || imagesOnly.length === 0) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % imagesOnly.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) => (prev - 1 + imagesOnly.length) % imagesOnly.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, imagesOnly.length]);

  if (!trabalho) {
    return (
      <main className="work-page">
        <div className="work-container">
          <h1 className="work-title">{title}</h1>
          <p>Conteúdo em preparação.</p>
          <Link to="/" className="work-back-btn">
            ← Voltar para o início
          </Link>
        </div>
      </main>
    );
  }

  const captionLines =
    t(`worksData.${trabalho.key}.caption`, { returnObjects: true }) || [];
  const paragraphs =
    t(`worksData.${trabalho.key}.paragraphs`, { returnObjects: true }) || [];

  const abrirLightbox = (imgSrc) => {
    const idx = imagesOnly.findIndex((img) => img.src === imgSrc);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const fecharLightbox = () => setLightboxIndex(null);

  const proximaImagem = (e) => {
    e?.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % imagesOnly.length);
  };

  const imagemAnterior = (e) => {
    e?.stopPropagation();
    setLightboxIndex(
      (prev) => (prev - 1 + imagesOnly.length) % imagesOnly.length,
    );
  };
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || imagesOnly.length <= 1) return;

    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    // Deslizou para a esquerda -> próxima imagem
    if (diff > 50) {
      setLightboxIndex((prev) => (prev + 1) % imagesOnly.length);
    }
    // Deslizou para a direita -> imagem anterior
    else if (diff < -50) {
      setLightboxIndex(
        (prev) => (prev - 1 + imagesOnly.length) % imagesOnly.length,
      );
    }

    touchStartX.current = null;
  };

  return (
    <main className="work-page">
      <article className="work-container">
        {/* 1. TÍTULO DO TRABALHO */}
         {/* NAVEGAÇÃO DISCRETA ENTRE TRABALHOS NO TOPO */}
        <nav className="work-top-nav" aria-label="Navegação entre trabalhos">
          {trabalhoAnterior ? (
            <Link to={`/trabalhos/${trabalhoAnterior.slug}`} className="work-nav-link prev">
              ← {t(`menu.works.${trabalhoAnterior.id}`)}
            </Link>
          ) : (
            <span />
          )}

          {proximoTrabalho ? (
            <Link to={`/trabalhos/${proximoTrabalho.slug}`} className="work-nav-link next">
              {t(`menu.works.${proximoTrabalho.id}`)} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
        <h1 className="work-title">{title}</h1>

        {/* 2. CAMPO VARIÁVEL DE MÍDIAS (Grade normal ou compacta para muitos itens) */}
        <div
          className={`work-media-grid count-${media.length} ${isCompactGrid ? "compact-grid" : ""}`}
        >
          {visibleMedia.map((item, index) => (
            <div key={item.src || index} className="work-media-item">
              {item.type === "image" ? (
                <img
                  src={item.thumb || item.src}
                  alt={item.alt || `${title} - ${index + 1}`}
                  onClick={() => abrirLightbox(item.src)}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <video
                  src={item.src}
                  controls
                  playsInline
                  poster={item.poster}
                />
              )}
            </div>
          ))}
        </div>

        {/* SENTINELA INVISÍVEL PARA CARREGAMENTO INFINITO NO SCROLL */}
        {hasMore && (
          <div
            ref={loadMoreRef}
            className="work-scroll-sentinel"
            aria-hidden="true"
          />
        )}

        {/* 3. LEGENDA / FICHA TÉCNICA */}
        <div className="work-caption">
          {Array.isArray(captionLines) &&
            captionLines.map((line, i) => <p key={i}>{line}</p>)}
        </div>

        {/* 4. TEXTO SOBRE O TRABALHO */}
        <div className="work-text">
          {Array.isArray(paragraphs) &&
            paragraphs.map((text, i) => <p key={i}>{text}</p>)}
        </div>
      </article>

      {/* LIGHTBOX (IMAGEM AMPLIADA COM NAVEGAÇÃO) */}
      {lightboxIndex !== null && (
        <div
          className="work-lightbox"
          onClick={fecharLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            className="lightbox-close"
            onClick={fecharLightbox}
            aria-label="Fechar"
          >
            ✕
          </button>

          {imagesOnly.length > 1 && (
            <button
              className="lightbox-nav prev"
              onClick={imagemAnterior}
              aria-label="Anterior"
            >
              ‹
            </button>
          )}

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={imagesOnly[lightboxIndex].src}
              alt={imagesOnly[lightboxIndex].alt || title}
            />
            <span className="lightbox-counter">
              {lightboxIndex + 1} / {imagesOnly.length}
            </span>
          </div>

          {imagesOnly.length > 1 && (
            <button
              className="lightbox-nav next"
              onClick={proximaImagem}
              aria-label="Próxima"
            >
              ›
            </button>
          )}
        </div>
      )}
    </main>
  );
}
