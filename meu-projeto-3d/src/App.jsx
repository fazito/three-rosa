import { Suspense, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, Html, Bounds } from "@react-three/drei";
import { useTranslation } from "react-i18next";
import { Model } from "./Modelo";
import { Navbar } from "./Navbar";
import { WorkPage } from "./WorkPage";
import "./App.scss";
import { ScrollToTopButton } from "./ScrollToTopButton";
import { BioPage } from "./BioPage";
import WorksOverviewPage from "./pages/WorksOverviewPage";

// Garante que qualquer mudança de URL abra exatamente no topo (Desktop e Mobile)
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // 1. Rola a janela principal instantaneamente
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // 2. Caso o scroll esteja preso em algum container interno no mobile
    const appContainer = document.querySelector(".app-container");
    if (appContainer) appContainer.scrollTop = 0;
  }, [pathname]);

  return null;
}
function Loader3D() {
  return (
    <Html center>
      <svg
        width="128"
        height="128"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#e74c3c"
          d="M31.6,3.5C5.9,13.6-6.6,42.7,3.5,68.4c10.1,25.7,39.2,38.3,64.9,28.1l-3.1-7.9c-21.3,8.4-45.4-2-53.8-23.3c-8.4-21.3,2-45.4,23.3-53.8L31.6,3.5z"
        >
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            dur="2s"
            from="0 50 50"
            to="360 50 50"
            repeatCount="indefinite"
          />
        </path>
        <path
          fill="#e74c3c"
          d="M42.3,39.6c5.7-4.3,13.9-3.1,18.1,2.7c4.3,5.7,3.1,13.9-2.7,18.1l4.1,5.5c8.8-6.5,10.6-19,4.1-27.7c-6.5-8.8-19-10.6-27.7-4.1L42.3,39.6z"
        >
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            dur="1s"
            from="0 50 50"
            to="-360 50 50"
            repeatCount="indefinite"
          />
        </path>
        <path
          fill="#e74c3c"
          d="M82,35.7C74.1,18,53.4,10.1,35.7,18S10.1,46.6,18,64.3l7.6-3.4c-6-13.5,0-29.3,13.5-35.3s29.3,0,35.3,13.5L82,35.7z"
        >
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            dur="2s"
            from="0 50 50"
            to="360 50 50"
            repeatCount="indefinite"
          />
        </path>
      </svg>
    </Html>
  );
}

// Componente exclusivo da Página Inicial (com o 3D)
function HomePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Tiago Fazito";
  }, []);

  return (
    <>
      <div className="canvas-background">
        <Canvas camera={{ position: [3, 0, 0.5], fov: 50 }}>
          <Suspense fallback={<Loader3D />}>
            <Stage environment="city" intensity={0.6} adjustCamera={false}>
              <Bounds fit clip margin={1.15}>
                <Model />
              </Bounds>
            </Stage>
          </Suspense>
          <OrbitControls
            makeDefault
            target={[0, 0, 0]}
            enableDamping
            enableZoom={true}
            minDistance={0.5}
            maxDistance={10}
          />
        </Canvas>
      </div>

      <div className="content-overlay">
        <div className="hero-center">
          <h1>{t("hero.title")}</h1>
          <p>{t("hero.subtitle")}</p>
          <button
            className="cta-button"
            onClick={() => navigate("/trabalhos/lar-partido")}
          >
            {t("hero.cta")}
          </button>
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <div className="app-container">
      <ScrollToTop />
      <ScrollToTopButton />
      {/* Menu fixo em todas as rotas */}
      <Navbar />

      {/* Alterna entre a Home (3D) e as páginas internas (sem 3D) */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/trabalhos" element={<WorksOverviewPage />} />
        <Route path="/trabalhos/:slug" element={<WorkPage />} />
        <Route path="/bio" element={<BioPage />} />
      </Routes>
    </div>
  );
}

export default App;
