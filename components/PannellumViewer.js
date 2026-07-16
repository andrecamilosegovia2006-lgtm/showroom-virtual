"use client";

import { useEffect, useRef } from "react";

// ============================================
// CONFIGURACIÓN DE ESCENAS DEL TOUR 360°
// Reemplazá "panorama" por tus imágenes equirectangulares
// exportadas desde D5 Render (ideal: 6000x3000px, .jpg)
// Ponelas en /public/panoramas/
// ============================================
const ESCENAS = {
  living: {
    title: "Living",
    panorama: "https://pannellum.org/images/alma.jpg", // ← reemplazar por "/panoramas/living.jpg"
    hotSpots: [
      { pitch: -2, yaw: 130, type: "scene", text: "Ir a Cocina", sceneId: "cocina" },
    ],
  },
  cocina: {
    title: "Cocina",
    panorama: "https://pannellum.org/images/bma-0.jpg", // ← reemplazar por "/panoramas/cocina.jpg"
    hotSpots: [
      { pitch: -2, yaw: 0, type: "scene", text: "Volver al Living", sceneId: "living" },
    ],
  },
  dormitorio: {
    title: "Dormitorio",
    panorama: "https://pannellum.org/images/jfkmemorial.jpg", // ← reemplazar por "/panoramas/dormitorio.jpg"
    hotSpots: [],
  },
};

export default function PannellumViewer() {
  const viewerRef = useRef(null);
  const instanceRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    // Cargamos Pannellum vía CDN (CSS + JS) solo en el cliente
    const cssId = "pannellum-css";
    if (!document.getElementById(cssId)) {
      const link = document.createElement("link");
      link.id = cssId;
      link.rel = "stylesheet";
      link.href = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css";
      document.head.appendChild(link);
    }

    const scriptId = "pannellum-js";
    const initViewer = () => {
      if (cancelled || !window.pannellum || !viewerRef.current) return;
      instanceRef.current = window.pannellum.viewer(viewerRef.current, {
        default: { firstScene: "living", sceneFadeDuration: 800, autoLoad: true },
        scenes: ESCENAS,
      });
    };

    if (window.pannellum) {
      initViewer();
    } else if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js";
      script.onload = initViewer;
      document.body.appendChild(script);
    } else {
      document.getElementById(scriptId).addEventListener("load", initViewer);
    }

    return () => {
      cancelled = true;
      if (instanceRef.current) instanceRef.current.destroy();
    };
  }, []);

  const irAEscena = (id) => {
    if (instanceRef.current) instanceRef.current.loadScene(id);
  };

  return (
    <>
      <div id="panorama" ref={viewerRef}></div>
      <div className="escenas">
        {Object.entries(ESCENAS).map(([id, escena]) => (
          <button key={id} onClick={() => irAEscena(id)}>
            {escena.title}
          </button>
        ))}
      </div>
    </>
  );
}
