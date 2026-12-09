import { Suspense, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, Html } from "@react-three/drei";
import { useTranslation } from "react-i18next";
import { Model } from "./Modelo";
import { Navbar } from "./Navbar";
import { WorkPage } from "./WorkPage";
import "./App.scss";
import { ScrollToTopButton } from './ScrollToTopButton';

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
      <div className="loader-container">
        <div className="spinner"></div>
        <p>Loading 3D Scene...</p>
      </div>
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
              <Model scale={2.5} />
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
        <Route path="/trabalhos/:slug" element={<WorkPage />} />
      </Routes>
    </div>
  );
}

export default App;
