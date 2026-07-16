"use client";

import dynamic from "next/dynamic";

// ssr:false es clave: Pannellum necesita "window", no puede
// renderizarse en el servidor.
const PannellumViewer = dynamic(() => import("./PannellumViewer"), {
  ssr: false,
  loading: () => <div id="panorama" />,
});

export default function Tour360() {
  return <PannellumViewer />;
}
