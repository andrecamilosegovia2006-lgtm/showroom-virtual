import Tour360 from "@/components/Tour360";

export default function Home() {
  return (
    <>
      <header>
        <div className="logo">Nombre del Proyecto</div>
        <nav>
          <a href="#recorrido">Video</a>
          <a href="#tour">Tour 360°</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <div className="hero">
        <div className="eyebrow">Showroom Virtual</div>
        <h1>Viví el proyecto antes de que exista</h1>
        <p>
          Recorré cada ambiente en 360° y mirá el video del recorrido completo,
          desde cualquier dispositivo.
        </p>
        <a href="#tour" className="cta">
          Ver tour 360°
        </a>
      </div>

      <section id="recorrido">
        <h2>Video recorrido</h2>
        <p className="subt">Un vistazo completo al proyecto, de principio a fin.</p>
        <div className="video-wrap">
          {/* Reemplazá el src por tu video real en /public/videos/ */}
          <video controls poster="/images/poster-video.jpg">
            <source src="/videos/recorrido.mp4" type="video/mp4" />
            Tu navegador no soporta video HTML5.
          </video>
        </div>
      </section>

      <section id="tour">
        <h2>Tour Virtual 360°</h2>
        <p className="subt">
          Explorá cada ambiente moviendo la cámara con el mouse o el dedo.
        </p>
        <Tour360 />
      </section>

      <section id="contacto">
        <h2>Contacto</h2>
        <p className="subt">
          Coordiná una visita o pedí más información sobre disponibilidad y precios.
        </p>
        <a href="https://wa.me/5490000000000" className="cta">
          Escribinos por WhatsApp
        </a>
      </section>

      <a href="https://wa.me/5490000000000" className="whatsapp" title="WhatsApp">
        💬
      </a>

      <footer>
        © 2026 Nombre del Proyecto — Showroom desarrollado con SketchUp + D5 Render
      </footer>
    </>
  );
}
