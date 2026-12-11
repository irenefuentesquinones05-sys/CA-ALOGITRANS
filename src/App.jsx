
import { useEffect, useState } from 'react';

import heroBannerImg from './assets/logo.png';

import Planes from './Componentes/planes';
import GestionFlotas from './Componentes/Gestion_Flotas';
import Nosotros from './Componentes/Nosotros';
import AlertasAvisos from './Componentes/alertas_avisos';
import Marketplace from './Componentes/Marketplace';
import SeguimientoRutas from './Componentes/Seguimiento_rutas';
import Contacto from './Componentes/Contacto';
import ReportesEstadisticas from './Componentes/ReportesEstadisticas';
import OptimizacionRutas from './Componentes/Optimizacion_rutas';

import camionTelefono from './assets/camion_telefono.jpeg';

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

  // GUARDAR USUARIO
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

  // NAVEGACIÓN
  const irA = (seccion) => {
    setSeccionActiva(seccion);
    setBusquedaAbierta(false);
    setTextoBusqueda('');

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // CERRAR SESIÓN
  const cerrarSesion = () => {
    setUsuarioRegistrado(null);
    irA('Inicio');
  };

  // ACCESO
  const confirmarAcceso = (e) => {
    e.preventDefault();
    setModalAuth(null);
    irA('Planes');
  };

  return (

    <div className="full-screen-app">

      {/* BARRA DE NAVEGACIÓN */}
      <header className="top-navbar">

        <button
          type="button"
          className="brand-box"
          aria-label="Ir al inicio"
          onClick={() => irA('Inicio')}
          style={{
            background: 'none',
            border: 0,
            color: 'inherit',
            textAlign: 'left'
          }}
        >

          <svg
            width="70"
            height="44"
            viewBox="0 0 115 72"
            fill="none"
            aria-hidden="true"
          >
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

        {/* MENÚ */}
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
            className={`nav-link-col nav-btn-reset ${seccionActiva === 'Alertas' ? 'is-selected' : ''}`}
            onClick={() => irA('Alertas')}
          >
            <span>📊</span>
            <span>Alertas y Avisos</span>
          </button>

          <button
            type="button"
            className={`nav-link-col nav-btn-reset ${seccionActiva === 'Marketplace' ? 'is-selected' : ''}`}
            onClick={() => irA('Marketplace')}
          >
            <span>🛒</span>
            <span>Marketplace</span>
          </button>

          <button
            type="button"
            className={`nav-link-col nav-btn-reset ${seccionActiva === 'Planes' ? 'is-selected' : ''}`}
            onClick={() => irA('Planes')}
          >
            <span>📋</span>
            <span>Planes</span>
          </button>

          <button
            type="button"
            className={`nav-link-col nav-btn-reset ${seccionActiva === 'Nosotros' ? 'is-selected' : ''}`}
            onClick={() => irA('Nosotros')}
          >
            <span>👤</span>
            <span>Nosotros</span>
          </button>

          <button
            type="button"
            className={`nav-link-col nav-btn-reset ${seccionActiva === 'Contacto' ? 'is-selected' : ''}`}
            onClick={() => irA('Contacto')}
          >
            <span>☎</span>
            <span>Contacto</span>
          </button>

        </nav>

        {/* ACCIONES */}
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
            onClick={() => {
              setBusquedaAbierta(!busquedaAbierta);
              setTextoBusqueda('');
            }}
          >
            🔍
          </button>

          {!usuarioRegistrado ? (

            <>
              <button
                type="button"
                className="login-btn"
                onClick={() => setModalAuth('login')}
              >
                Iniciar Sesión
              </button>

              <button
                type="button"
                className="register-btn"
                onClick={() => setModalAuth('registro')}
              >
                Registrarse
              </button>
            </>

          ) : (

            <div className="user-profile-pill">

              <span className="user-avatar-circle">
                {usuarioRegistrado.avatar || '🚛'}
              </span>

              <div className="user-profile-info">

                <span className="user-profile-name">
                  {usuarioRegistrado.nombreTransportista}
                </span>

                <span className="user-profile-plan">
                  ★ {usuarioRegistrado.planNombre || 'Usuario'}
                </span>

              </div>

              <button
                type="button"
                className="logout-mini-btn"
                onClick={cerrarSesion}
              >
                Salir
              </button>

            </div>

          )}

        </div>

      </header>

      {/* CONTENIDO DE LAS SECCIONES */}

      {seccionActiva === 'Seguimiento' ? (

        <SeguimientoRutas
          onVolverInicio={() => irA('Inicio')}
        />

      ) : seccionActiva === 'Optimizacion' ? (

        <OptimizacionRutas
          onVolverInicio={() => irA('Inicio')}
        />

      ) : seccionActiva === 'Reportes' ? (

        <ReportesEstadisticas
          onVolverInicio={() => irA('Inicio')}
        />

      ) : seccionActiva === 'Nosotros' ? (

        <Nosotros
          onVolverInicio={() => irA('Inicio')}
        />

      ) : seccionActiva === 'Flotas' ? (

        <GestionFlotas
          onVolverInicio={() => irA('Inicio')}
        />

      ) : seccionActiva === 'Planes' ? (

        <Planes
          usuarioRegistrado={usuarioRegistrado}
          onSuscribirPlan={(datosUsuario) => setUsuarioRegistrado(datosUsuario)}
          onVolverInicio={() => irA('Inicio')}
        />

      ) : seccionActiva === 'Alertas' ? (

        <AlertasAvisos
          onVolverInicio={() => irA('Inicio')}
        />

      ) : seccionActiva === 'Marketplace' ? (

        <Marketplace
          onVolverInicio={() => irA('Inicio')}
        />

      ) : seccionActiva === 'Contacto' ? (

        <Contacto
          onVolverInicio={() => irA('Inicio')}
        />

      ) : (

        /* INICIO */
        <main>

          <section id="inicio" className="hero-full">

         <picture className="hero-bg-photo">
  <source
    media="(max-width: 600px)"
    srcSet={camionTelefono}
  />

  <img
    src={heroBannerImg}
    alt="Camión transportando caña de azúcar"
  />
</picture>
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

              <button
                type="button"
                className="hero-cta-btn"
                onClick={() => irA('Planes')}
              >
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

            <svg
              className="wave-bottom"
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              aria-hidden="true"
            >

              <path
                d="M0,12 C380,90 1060,90 1440,12 L1440,80 L0,80 Z"
                fill="#176127"
              />

              <path
                d="M0,34 C420,94 1020,94 1440,34 L1440,80 L0,80 Z"
                fill="#ffffff"
              />

            </svg>

          </section>

          {/* SERVICIOS */}
          <section id="servicios" className="services-full">

            <div className="services-title-bar">
              <span className="side-rule" />
              <h2>Nuestros Servicios</h2>
              <span className="side-rule" />
            </div>

            <div className="four-cards-row">

              {/* SEGUIMIENTO EN TIEMPO REAL */}
              <article
                className="card-service card-flotas-click"
                role="button"
                tabIndex={0}
                onClick={() => irA('Seguimiento')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    irA('Seguimiento');
                  }
                }}
              >

                <div className="card-icon-wrap">📍</div>

                <h3>Seguimiento en Tiempo Real</h3>

                <p>
                  Ubica tus camiones en <br />
                  cualquier momento.
                </p>

              </article>

              {/* OPTIMIZACIÓN DE RUTAS */}
              <article
                className="card-service card-flotas-click"
                role="button"
                tabIndex={0}
                onClick={() => irA('Optimizacion')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    irA('Optimizacion');
                  }
                }}
              >

                <div className="card-icon-wrap">🗺️</div>

                <h3>Optimización de Rutas</h3>

                <p>
                  Reduce tiempos y costos <br />
                  de transporte.
                </p>

              </article>

              {/* GESTIÓN DE FLOTAS */}
              <article
                className="card-service card-flotas-click"
                role="button"
                tabIndex={0}
                onClick={() => irA('Flotas')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    irA('Flotas');
                  }
                }}
              >

                <div className="card-icon-wrap">🚛</div>

                <h3>Gestión de Flotas</h3>

                <p>
                  Administra tu flota de <br />
                  forma eficiente.
                </p>

              </article>

              {/* REPORTES Y ESTADÍSTICAS */}
              <article
                className="card-service card-reportes-click"
                role="button"
                tabIndex={0}
                onClick={() => irA('Reportes')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    irA('Reportes');
                  }
                }}
              >

                <div className="card-icon-wrap">📊</div>

                <h3>Reportes y Estadísticas</h3>

                <p>
                  Analiza tu operación con <br />
                  datos precisos.
                </p>

              </article>

            </div>

          </section>

        </main>

      )}

      {/* MODAL DE ACCESO */}
      {modalAuth && (

        <div
          className="auth-backdrop"
          onClick={() => setModalAuth(null)}
        >

          <div
            className="auth-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <h3>
              {modalAuth === 'login'
                ? 'Iniciar Sesión'
                : 'Registrarse'}
            </h3>

            <p>Caña LogiTrans</p>

            <form onSubmit={confirmarAcceso}>

              {modalAuth === 'registro' && (
                <input
                  type="text"
                  placeholder="Nombre completo"
                  required
                />
              )}

              <input
                type="email"
                placeholder="Correo electrónico"
                required
              />

              <input
                type="password"
                placeholder="Contraseña"
                required
              />

              <div className="auth-modal-btns">

                <button
                  type="button"
                  className="login-btn"
                  onClick={() => setModalAuth(null)}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="register-btn"
                >
                  {modalAuth === 'login'
                    ? 'Entrar'
                    : 'Elegir Plan'}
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
