
import './Contacto.css';

// =====================================================
// DATOS DE CONTACTO
// CAMBIA AQUÍ EL NÚMERO DE TELÉFONO Y EL CORREO
// =====================================================

const TELEFONO_VISIBLE = '+591 (3) 123-4567';

// WhatsApp: escribe el número con código de país,
// sin espacios, sin paréntesis y sin el signo +.
const TELEFONO_WHATSAPP = '59131234567';

// Cambia aquí el correo electrónico de contacto.
const CORREO_CONTACTO = 'contacto@canalogitrans.com';

export default function Contacto({ onVolverInicio }) {
  return (
    <main className="contacto-page">

      {/* BOTÓN PARA VOLVER AL INICIO */}
      <div className="contacto-top">
        <button
          type="button"
          className="contacto-back-btn"
          onClick={onVolverInicio}
        >
          ← Volver a Inicio
        </button>
      </div>

      {/* ENCABEZADO VERDE */}
      <section className="contacto-banner">
        <div className="contacto-banner-title">
          <span className="contacto-star">★</span>

          <div>
            <h1>Contacto</h1>
            <p>Estamos aquí para ayudarte</p>
          </div>
        </div>

        <span className="contacto-message-icon">•••</span>
      </section>

      {/* TARJETAS DE CONTACTO */}
      <section className="contacto-cards">

        {/* TARJETA DE LLAMADAS */}
        <article className="contacto-card contacto-card-phone">

          <div className="contacto-icon-circle phone-circle">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M22 16.92v3a2 2 0 0 1-2.18 2
                19.79 19.79 0 0 1-8.63-3.07
                19.5 19.5 0 0 1-6-6
                A19.79 19.79 0 0 1 2.12 4.2
                2 2 0 0 1 4.11 2h3
                a2 2 0 0 1 2 1.72
                c.12.96.36 1.9.7 2.8
                a2 2 0 0 1-.45 2.11L8.09 9.91
                a16 16 0 0 0 6 6l1.27-1.27
                a2 2 0 0 1 2.11-.45
                c.9.34 1.84.58 2.8.7
                A2 2 0 0 1 22 16.92z"
              />
            </svg>
          </div>

          <h2>Llámanos</h2>

          <h3>{TELEFONO_VISIBLE}</h3>

          <p>Atención inmediata de soporte</p>

          <a
            className="contacto-outline-btn"
            href={`tel:${TELEFONO_VISIBLE.replace(/[^0-9+]/g, '')}`}
          >
            Llamar ahora <span>→</span>
          </a>

        </article>

        {/* TARJETA DE WHATSAPP */}
        <article className="contacto-card contacto-card-whatsapp">

          <span className="contacto-fast-label">★ Más Rápido</span>

          <div className="contacto-icon-circle whatsapp-circle">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0
                C5.5 0 .16 5.34.16 11.9
                c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65
                a11.9 11.9 0 0 0 5.75 1.47h.01
                c6.56 0 11.9-5.34 11.9-11.9
                0-3.18-1.24-6.17-3.44-8.44z
                M12.05 21.8a9.9 9.9 0 0 1-5.05-1.39l-.36-.21
                -3.74.98 1-3.65-.24-.38
                a9.86 9.86 0 1 1 8.39 4.65z"
              />
              <path
                d="M17.48 14.3c-.3-.15-1.77-.87-2.05-.97
                -.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17
                -.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5
                -.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61
                .13-.13.3-.35.45-.52.15-.18.2-.3.3-.5
                .1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23
                -.25-.58-.5-.5-.68-.5h-.58c-.2 0-.53.08-.8.38
                -.28.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1
                c.15.2 2.1 3.2 5.08 4.48.7.3 1.25.48 1.67.61
                .7.22 1.34.19 1.85.12.57-.08 1.77-.73 2.02-1.43
                .25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35z"
              />
            </svg>
          </div>

          <h2>Chat en Vivo</h2>

          <h3>Atención de Lunes a Viernes</h3>

          <p>Estamos disponibles para atender tus consultas</p>

          <a
            className="contacto-whatsapp-btn"
            href={`https://wa.me/${TELEFONO_WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chatear ahora
          </a>

        </article>

        {/* TARJETA DE CORREO */}
        <article className="contacto-card contacto-card-email">

          <div className="contacto-icon-circle email-circle">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 6-10 7L2 6" />
            </svg>
          </div>

          <h2>Envía un Mensaje</h2>

          <h3>Respuesta en menos de 24 horas</h3>

          <p>Soporte y atención personalizada</p>

          <a
            className="contacto-outline-btn"
            href={`mailto:${CORREO_CONTACTO}`}
          >
            Escribir mensaje <span>→</span>
          </a>

        </article>

      </section>

      {/* INFORMACIÓN INFERIOR */}
      <section className="contacto-extra">

        <p>
          ¿Buscas a alguien en particular? Consulta nuestro{' '}
          <strong>Directorio del Equipo.</strong>
        </p>

        <p>
          Para consultas de prensa o alianzas, escribe a{' '}
          <a href={`mailto:${CORREO_CONTACTO}`}>
            {CORREO_CONTACTO}
          </a>{' '}
          o consulta nuestros <strong>Contactos Regionales.</strong>
        </p>

      </section>

    </main>
  );
}
