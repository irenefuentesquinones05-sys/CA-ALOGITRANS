import './Nosotros.css';
import imagenBanner from '../assets/logo.png';
import imagenCampoInferior from '../assets/infe.png';
export default function Nosotros() {
  return (
    <main className="nosotros-pagina">
      {/* 1. BANNER PRINCIPAL */}
      <section className="nosotros-banner">
        <img
          src={imagenBanner}
          alt="Camión transportando caña de azúcar"
          className="nosotros-banner-imagen"
        />

        <div className="nosotros-banner-contenido">
          <h1>
            ¿Quiénes <span>somos?</span>
          </h1>

          <p>
            <strong>Caña LogiTrans</strong> es una plataforma digital diseñada para mejorar
            la gestión del transporte y la logística del sector cañero. Nuestro
            objetivo es conectar a transportistas, productores y empresas
            mediante herramientas tecnológicas que permitan optimizar
            los procesos de transporte.
          </p>
        </div>
      </section>

      {/* CONTENEDOR DE SECCIONES INFERIORES */}
      <div className="nosotros-contenedor">
        
        {/* 2. MISIÓN Y VISIÓN */}
        <section className="nosotros-mision-vision">
          <div className="mv-tarjeta">
            <div className="mv-icono">
              {/* Ícono de Diana / Objetivo */}
              <svg viewBox="0 0 24 24" fill="none" stroke="#075e2b" strokeWidth="2.2">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1.5" fill="#075e2b" />
                <path d="M18 6L12 12M15 5h4v4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="mv-texto">
              <h2>Nuestra misión</h2>
              <p>
                Facilitar la gestión del transporte cañero mediante soluciones digitales
                que mejoren la eficiencia, seguridad y organización de las operaciones.
              </p>
            </div>
          </div>

          <div className="mv-tarjeta">
            <div className="mv-icono">
              {/* Ícono de Ojo / Visión */}
              <svg viewBox="0 0 24 24" fill="none" stroke="#075e2b" strokeWidth="2.2">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                <circle cx="12" cy="12" r="3" fill="#075e2b" />
              </svg>
            </div>
            <div className="mv-texto">
              <h2>Nuestra visión</h2>
              <p>
                Ser una plataforma de referencia en la transformación digital del
                transporte y la logística del sector cañero.
              </p>
            </div>
          </div>
        </section>

        {/* 3. NUESTROS OBJETIVOS */}
        <section className="nosotros-objetivos">
          <div className="objetivos-titulo-linea">
            <span></span>
            <h2>Nuestros Objetivos</h2>
            <span></span>
          </div>

          <div className="objetivos-grid">
            {/* Objetivo 1 */}
            <div className="objetivo-card">
              <div className="objetivo-icono">
                <svg viewBox="0 0 24 24" fill="#076e32">
                  <path d="M3 6h11v9H3V6zm12 3h3.5l2.5 3v3h-6V9zM6 18a2 2 0 100-4 2 2 0 000 4zm11 0a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
              </div>
              <h3>Optimizar el transporte</h3>
              <p>Mejorar la planificación y organización de los viajes.</p>
            </div>

            {/* Objetivo 2 */}
            <div className="objetivo-card">
              <div className="objetivo-icono">
                <svg viewBox="0 0 24 24" fill="#076e32">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                </svg>
              </div>
              <h3>Seguimiento en tiempo real</h3>
              <p>Facilitar la ubicación y supervisión de los camiones.</p>
            </div>

            {/* Objetivo 3 */}
            <div className="objetivo-card">
              <div className="objetivo-icono">
                <svg viewBox="0 0 24 24" fill="#076e32">
                  <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 14l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                </svg>
              </div>
              <h3>Control de flotas</h3>
              <p>Administrar unidades, conductores y cargas.</p>
            </div>

            {/* Objetivo 4 */}
            <div className="objetivo-card">
              <div className="objetivo-icono">
                <svg viewBox="0 0 24 24" fill="#076e32">
                  <path d="M4 18h3v-6H4v6zm5 0h3V9H9v9zm5 0h3V6h-3v12zm5-15l-6 6-4-4-5 5 1.4 1.4L9 7.8l4 4L20.4 4.4 19 3z" />
                </svg>
              </div>
              <h3>Mejorar la eficiencia</h3>
              <p>Reducir tiempos y facilitar la toma de decisiones.</p>
            </div>
          </div>
        </section>

        {/* 4. ¿POR QUÉ ELEGIR CAÑA LOGITRANS? */}
        <section className="nosotros-por-que">
          <div className="por-que-lista-contenedor">
            <div className="por-que-header">
              <svg viewBox="0 0 24 24" fill="#d4af37" width="22" height="22">
                <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0011 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 003.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
              </svg>
              <h2>¿Por qué elegir Caña LogiTrans?</h2>
            </div>

            <ul className="por-que-lista">
              <li>
                <span className="check-circulo">✓</span>
                Información organizada en un solo lugar.
              </li>
              <li>
                <span className="check-circulo">✓</span>
                Control de las unidades de transporte.
              </li>
              <li>
                <span className="check-circulo">✓</span>
                Seguimiento de los viajes.
              </li>
              <li>
                <span className="check-circulo">✓</span>
                Optimización de rutas.
              </li>
              <li>
                <span className="check-circulo">✓</span>
                Reportes y estadísticas de las operaciones.
              </li>
            </ul>
          </div>

          <div className="por-que-imagen-contenedor">
            <img
              src={imagenCampoInferior}
              alt="Conectando el campo con el destino"
            />
            
          </div>
        </section>

      </div>
    </main>
  );
}