import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useEmblaCarousel from "embla-carousel-react";
import { CATALOGO_TRABALHOS, LISTA_TRABALHOS } from "./worksCatalog";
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

  const trabalho = CATALOGO_TRABALHOS[slug];
  const itemLista = LISTA_TRABALHOS.find((item) => item.slug === slug);
  const title = trabalho
    ? t(`worksData.${trabalho.key}.title`)
    : itemLista
      ? t(`menu.works.${itemLista.id}`)
      : t("work.comingSoon", "Em breve");

  const trabalhosDisponiveis = LISTA_TRABALHOS.filter(
    (item) => CATALOGO_TRABALHOS[item.slug],
  );
  const indiceAtual = trabalhosDisponiveis.findIndex(
    (item) => item.slug === slug,
  );
  const trabalhoAnterior =
    indiceAtual > 0 ? trabalhosDisponiveis[indiceAtual - 1] : null;
  const proximoTrabalho =
    indiceAtual !== -1 && indiceAtual < trabalhosDisponiveis.length - 1
      ? trabalhosDisponiveis[indiceAtual + 1]
      : null;

  const media = trabalho?.media || [];
  const isCompactGrid = media.length > COMPACT_THRESHOLD;
  const visibleMedia = isCompactGrid ? media.slice(0, visibleCount) : media;
  const hasMore = isCompactGrid && visibleCount < media.length;

  const imagesOnly = media.filter((item) => item.type === "image");

  // 1. Atualiza título da página (SEO)
  useEffect(() => {
    document.title = `${title} | Tiago Fazito`;
  }, [title]);

  // 2. Carregamento progressivo automático via IntersectionObserver
  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!hasMore || !sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + BATCH_SIZE, media.length));
        }
      },
      {
        root: null,
        rootMargin: "700px 0px",
        threshold: 0,
      },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, visibleCount, media.length]);

  if (!trabalho) {
    return (
      <main className="work-page">
        <div className="work-container">
          <h1 className="work-title">{title}</h1>
          <p>{t("work.inPreparation", "Conteúdo em preparação.")}</p>
          <Link to="/" className="work-back-btn">
            {t("work.backHome", "← Voltar para o início")}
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

  return (
    <main className="work-page">
      <article className="work-container">
        {/* NAVEGAÇÃO DISCRETA NO TOPO */}
        <nav className="work-top-nav" aria-label="Navegação entre trabalhos">
          {trabalhoAnterior ? (
            <Link
              to={`/trabalhos/${trabalhoAnterior.slug}`}
              className="work-nav-link prev"
            >
              ← {t(`menu.works.${trabalhoAnterior.id}`)}
            </Link>
          ) : (
            <span />
          )}

          {proximoTrabalho ? (
            <Link
              to={`/trabalhos/${proximoTrabalho.slug}`}
              className="work-nav-link next"
            >
              {t(`menu.works.${proximoTrabalho.id}`)} →
            </Link>
          ) : (
            <span />
          )}
        </nav>

        {/* 1. TÍTULO DO TRABALHO */}
        <h1 className="work-title">{title}</h1>

        {/* 2. CAMPO VARIÁVEL DE MÍDIAS */}
        <div
          className={`work-media-grid ${media.length === 1 ? 'count-1' : ''} ${
            isCompactGrid ? 'compact-grid' : ''
          } ${trabalho.orientation === 'landscape' ? 'landscape' : ''}`}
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
              ) : item.type === "vimeo" ? (
                <div className="work-video-embed">
                  <iframe
                    src={"https://player." + "vimeo.com" + "/video/" + item.vimeoId}
                    title={item.title || title}
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                  />
                </div>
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

      {/* LIGHTBOX COM DESLIZE REAL (EMBLA CAROUSEL) */}
      {lightboxIndex !== null && (
        <LightboxCarousel
          images={imagesOnly}
          initialIndex={lightboxIndex}
          title={title}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </main>
  );
}

// Componente isolado do Lightbox com física de arraste real e carregamento sob demanda
function LightboxCarousel({ images, initialIndex, title, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    startIndex: initialIndex,
    loop: true,
    dragFree: false,
  });

  const scrollPrev = useCallback(
    (e) => {
      e?.stopPropagation();
      emblaApi?.scrollPrev();
    },
    [emblaApi],
  );

  const scrollNext = useCallback(
    (e) => {
      e?.stopPropagation();
      emblaApi?.scrollNext();
    },
    [emblaApi],
  );

  // Sincroniza o contador conforme o usuário arrasta os slides
  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setCurrentIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  // Navegação por teclado (Setas e ESC)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") emblaApi?.scrollNext();
      if (e.key === "ArrowLeft") emblaApi?.scrollPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [emblaApi, onClose]);

  return (
    <div className="work-lightbox" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Fechar">
        ✕
      </button>

      {images.length > 1 && (
        <button
          className="lightbox-nav prev"
          onClick={scrollPrev}
          aria-label="Anterior"
        >
          ‹
        </button>
      )}

      {/* Viewport do Embla: ocupa toda a área deslizável */}
      <div
        className="embla-viewport"
        ref={emblaRef}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="embla-container">
          {images.map((img, idx) => {
            // Renderiza a imagem real apenas no slide atual e nos 2 vizinhos
            const dist = Math.abs(idx - currentIndex);
            const isNear = dist <= 2 || dist >= images.length - 2;

            return (
              <div className="embla-slide" key={img.src || idx}>
                {isNear ? (
                  <img
                    src={img.src}
                    alt={img.alt || `${title} - ${idx + 1}`}
                    draggable={false}
                  />
                ) : (
                  <div className="embla-placeholder" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <span className="lightbox-counter">
        {currentIndex + 1} / {images.length}
      </span>

      {images.length > 1 && (
        <button
          className="lightbox-nav next"
          onClick={scrollNext}
          aria-label="Próxima"
        >
          ›
        </button>
      )}
    </div>
  );
}
