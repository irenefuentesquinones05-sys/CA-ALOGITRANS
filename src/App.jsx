import { useEffect, useState } from 'react';
import heroBannerImg from './assets/logo.png';
import Planes from './Componentes/planes';
import './App.css';

function App() {
  const [seccionActiva, setSeccionActiva] = useState('Inicio');
  const [busquedaAbierta, setBusquedaAbierta] = useState(false);
  const [textoBusqueda, setTextoBusqueda] = useState('');
  const [modalAuth, setModalAuth] = useState(null);

  const [usuarioRegistrado, setUsuarioRegistrado] = useState(() => {
    try {
      const guardado = localStorage.getItem('canaLogiTrans_usuario');
      return guardado ? JSON.parse(guardado) : null;
    } catch {
      localStorage.removeItem('canaLogiTrans_usuario');
      return null;
    }
  });

  useEffect(() => {
    if (usuarioRegistrado) {
      localStorage.setItem(
        'canaLogiTrans_usuario',
        JSON.stringify(usuarioRegistrado)
      );
    } else {
      localStorage.removeItem('canaLogiTrans_usuario');
    }
  }, [usuarioRegistrado]);

  const irA = (seccion) => {
    setSeccionActiva(seccion);
    setBusquedaAbierta(false);
    setTextoBusqueda('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cerrarSesion = () => {
    setUsuarioRegistrado(null);
    irA('Inicio');
  };

  const confirmarAcceso = (e) => {
    e.preventDefault();
    // Este formulario conserva el flujo original: después de entrar/registrarse,
    // dirige al usuario a la pantalla independiente de planes.
    setModalAuth(null);
    irA('Planes');
  };

  return (
    <div className="full-screen-app">
      <header className="top-navbar">
        <button
          type="button"
          className="brand-box"
          aria-label="Ir al inicio"
          onClick={() => irA('Inicio')}
          style={{ background: 'none', border: 0, color: 'inherit', textAlign: 'left' }}
        >
          <svg width="70" height="44" viewBox="0 0 115 72" fill="none" aria-hidden="true">
            <path d="M22 58 C18 35, 10 20, 4 12" stroke="#2e9e3e" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M26 58 C24 30, 22 14, 18 4" stroke="#1b6e2d" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M30 58 C32 32, 36 16, 42 8" stroke="#4cb944" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M18 58 C12 42, 6 34, 2 30" stroke="#4cb944" strokeWidth="3" strokeLinecap="round" />
            <rect x="28" y="28" width="44" height="22" rx="3" fill="#13381c" />
            <line x1="34" y1="34" x2="66" y2="34" stroke="#fff" strokeWidth="2" />
            <line x1="34" y1="40" x2="66" y2="40" stroke="#fff" strokeWidth="2" />
            <path d="M74 33 H88 L95 42 V50 H74 V33 Z" fill="#13381c" />
            <path d="M78 36 H86 L90 41 H78 V36 Z" fill="#fff" />
            <circle cx="40" cy="52" r="5.5" fill="#13381c" stroke="#fff" strokeWidth="2" />
            <circle cx="62" cy="52" r="5.5" fill="#13381c" stroke="#fff" strokeWidth="2" />
            <circle cx="84" cy="52" r="5.5" fill="#13381c" stroke="#fff" strokeWidth="2" />
            <path d="M8 60 Q52 52 98 60" stroke="#13381c" strokeWidth="2.5" fill="none" />
          </svg>
          <span className="brand-title">
            <span className="brand-line-1">Caña</span>
            <span className="brand-line-2">LogiTrans</span>
          </span>
        </button>

        <nav className="nav-menu" aria-label="Navegación principal">
          <button
            type="button"
            className={`nav-pill-btn ${seccionActiva === 'Inicio' ? 'is-active' : ''}`}
            onClick={() => irA('Inicio')}
          >
            Inicio
          </button>

          <button
            type="button"
            className={`nav-link-col nav-btn-reset ${seccionActiva === 'Servicios' ? 'is-selected' : ''}`}
            onClick={() => {
              if (seccionActiva !== 'Inicio') irA('Inicio');
              setTimeout(() => {
                document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' });
                setSeccionActiva('Servicios');
              }, 0);
            }}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 20h18M6 16v-4M10 16V9M14 16v-6M18 16V6" strokeLinecap="round" />
              <path d="M5 10l5-4 4 2 5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Alertas y Avisos</span>
          </button>

          <button
            type="button"
            className={`nav-link-col nav-btn-reset ${seccionActiva === 'Planes' ? 'is-selected' : ''}`}
            onClick={() => irA('Planes')}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="5" y="3" width="14" height="18" rx="2" />
              <path d="M9 8h6M9 12h6M9 16h4" strokeLinecap="round" />
            </svg>
            <span>Planes</span>
          </button>

          <button
            type="button"
            className="nav-link-col nav-btn-reset"
            onClick={() => irA('Inicio')}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20c1.5-4 12.5-4 14 0" strokeLinecap="round" />
            </svg>
            <span>Nosotros</span>
          </button>

          <button
            type="button"
            className="nav-link-col nav-btn-reset"
            onClick={() => irA('Inicio')}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
              <rect x="2" y="13" width="4" height="6" rx="2" />
              <rect x="18" y="13" width="4" height="6" rx="2" />
            </svg>
            <span>Contacto</span>
          </button>
        </nav>

        <div className="header-actions">
          {busquedaAbierta && (
            <input
              type="text"
              className="quick-search"
              placeholder="Buscar..."
              value={textoBusqueda}
              onChange={(e) => setTextoBusqueda(e.target.value)}
              autoFocus
            />
          )}

          <button
            type="button"
            className="search-icon-btn"
            aria-label="Abrir búsqueda"
            onClick={() => {
              setBusquedaAbierta((abierta) => !abierta);
              setTextoBusqueda('');
            }}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#13381c" strokeWidth="2.4" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
          </button>

          {!usuarioRegistrado ? (
            <>
              <button type="button" className="login-btn" onClick={() => setModalAuth('login')}>
                Iniciar Sesión
              </button>
              <button type="button" className="register-btn" onClick={() => setModalAuth('registro')}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <circle cx="10" cy="8" r="3.5" />
                  <path d="M3 19c1.2-3.5 12.8-3.5 14 0" strokeLinecap="round" />
                  <path d="M19 8v6M16 11h6" strokeLinecap="round" />
                </svg>
                <span>Registrarse</span>
              </button>
            </>
          ) : (
            <div className="user-profile-pill">
              <span className="user-avatar-circle" title={usuarioRegistrado.nombreTransportista}>
                {usuarioRegistrado.avatar || '🚛'}
              </span>
              <div className="user-profile-info">
                <span className="user-profile-name">{usuarioRegistrado.nombreTransportista}</span>
                <span className="user-profile-plan">★ {usuarioRegistrado.planNombre || 'Usuario'}</span>
              </div>
              <button type="button" className="logout-mini-btn" title="Cerrar sesión" onClick={cerrarSesion}>
                Salir
              </button>
            </div>
          )}
        </div>
      </header>

      {/* IMPORTANTE: se renderiza UNA SOLA pantalla. Planes nunca comparte
          el contenido con el banner ni con las tarjetas de servicios. */}
      {seccionActiva === 'Planes' ? (
        <Planes
          usuarioRegistrado={usuarioRegistrado}
          onSuscribirPlan={(datosUsuario) => setUsuarioRegistrado(datosUsuario)}
          onVolverInicio={() => irA('Inicio')}
        />
      ) : (
        <main>
          <section id="inicio" className="hero-full">
            <div
              className="hero-bg-photo"
              style={{ backgroundImage: `url(${heroBannerImg})` }}
            />
            <div className="corner-curve" />

            <div className="hero-text-box">
              <h1>
                Caña <span>LogiTrans</span>
              </h1>
              <h2>Conectando el campo con el destino</h2>
              <p>
                Plataforma digital para el transporte y <br />
                la logística del sector cañero.
              </p>

              <button type="button" className="hero-cta-btn" onClick={() => irA('Planes')}>
                Comenzar Ahora <span>→</span>
              </button>

              <div className="features-line">
                <div className="feature-pill">
                  <span className="check-badge">✓</span>
                  <span>Seguimiento en tiempo real</span>
                </div>
                <span className="pipe-sep">|</span>
                <div className="feature-pill">
                  <span className="check-badge">✓</span>
                  <span>Rutas optimizadas</span>
                </div>
                <span className="pipe-sep">|</span>
                <div className="feature-pill">
                  <span className="check-badge">✓</span>
                  <span>Mayor eficiencia</span>
                </div>
              </div>
            </div>

            <svg className="wave-bottom" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0,12 C380,90 1060,90 1440,12 L1440,80 L0,80 Z" fill="#176127" />
              <path d="M0,34 C420,94 1020,94 1440,34 L1440,80 L0,80 Z" fill="#ffffff" />
            </svg>
          </section>

          <section id="servicios" className="services-full">
            <div className="services-title-bar">
              <span className="side-rule" />
              <h2>Nuestros Servicios</h2>
              <span className="side-rule" />
            </div>

            <div className="four-cards-row">
              <article className="card-service">
                <div className="card-icon-wrap">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="#134e22" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                  </svg>
                </div>
                <h3>Seguimiento en Tiempo Real</h3>
                <p>Ubica tus camiones en <br />cualquier momento.</p>
              </article>

              <article className="card-service">
                <div className="card-icon-wrap">
                  <svg width="38" height="32" viewBox="0 0 36 28" fill="none" stroke="#134e22" strokeWidth="2.2" aria-hidden="true">
                    <path d="M7 11a4 4 0 1 1 8 0c0 3.5-4 7-4 7s-4-3.5-4-7z" fill="#134e22" />
                    <circle cx="11" cy="11" r="1.4" fill="#eef6ef" />
                    <path d="M23 7a3.5 3.5 0 1 1 7 0c0 3-3.5 6-3.5 6S23 10 23 7z" fill="#134e22" />
                    <circle cx="26.5" cy="7" r="1.2" fill="#eef6ef" />
                    <path d="M11 20 C14 25, 22 25, 22 19 C22 15, 26 15, 26.5 14" strokeDasharray="3 2" strokeLinecap="round" />
                  </svg>
                </div>
                <h3>Optimización de Rutas</h3>
                <p>Reduce tiempos y costos <br />de transporte.</p>
              </article>

              <article className="card-service">
                <div className="card-icon-wrap">
                  <svg width="42" height="32" viewBox="0 0 40 28" fill="#134e22" aria-hidden="true">
                    <line x1="2" y1="11" x2="10" y2="11" stroke="#134e22" strokeWidth="2" strokeLinecap="round" />
                    <line x1="4" y1="15" x2="10" y2="15" stroke="#134e22" strokeWidth="2" strokeLinecap="round" />
                    <line x1="1" y1="19" x2="10" y2="19" stroke="#134e22" strokeWidth="2" strokeLinecap="round" />
                    <rect x="12" y="8" width="15" height="12" rx="1.5" />
                    <path d="M28 11h5l4 4v5h-9v-9z" />
                    <circle cx="17" cy="21" r="2.7" fill="#eef6ef" stroke="#134e22" strokeWidth="2" />
                    <circle cx="32" cy="21" r="2.7" fill="#eef6ef" stroke="#134e22" strokeWidth="2" />
                  </svg>
                </div>
                <h3>Gestión de Flotas</h3>
                <p>Administra tu flota de <br />forma eficiente.</p>
              </article>

              <article className="card-service">
                <div className="card-icon-wrap">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#134e22" strokeWidth="2.2" aria-hidden="true">
                    <path d="M4 20h16" strokeLinecap="round" />
                    <rect x="6" y="13" width="2.5" height="7" fill="#134e22" />
                    <rect x="11" y="10" width="2.5" height="10" fill="#134e22" />
                    <rect x="16" y="7" width="2.5" height="13" fill="#134e22" />
                    <path d="M5 11l5-4 3.5 2L19 4" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M16 4h3v3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>Reportes y Estadísticas</h3>
                <p>Analiza tu operación con <br />datos precisos.</p>
              </article>
            </div>
          </section>
        </main>
      )}

      {modalAuth && (
        <div className="auth-backdrop" onClick={() => setModalAuth(null)}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{modalAuth === 'login' ? 'Iniciar Sesión' : 'Registrarse'}</h3>
            <p>Caña LogiTrans</p>
            <form onSubmit={confirmarAcceso}>
              {modalAuth === 'registro' && (
                <input type="text" placeholder="Nombre completo" required />
              )}
              <input type="email" placeholder="Correo electrónico" required />
              <input type="password" placeholder="Contraseña" required />
              <div className="auth-modal-btns">
                <button type="button" className="login-btn" onClick={() => setModalAuth(null)}>
                  Cancelar
                </button>
                <button type="submit" className="register-btn">
                  {modalAuth === 'login' ? 'Entrar' : 'Elegir Plan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
