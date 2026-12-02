import { useState } from 'react';

const AVATARES_PERFIL = [
  { id: 'camionero', emoji: '🚛', label: 'Transportista' },
  { id: 'agricultor', emoji: '🌾', label: 'Cañero' },
  { id: 'conductor', emoji: '🧑‍✈️', label: 'Conductor' },
  { id: 'ingenio', emoji: '🏭', label: 'Ingenio' },
  { id: 'flota', emoji: '🚜', label: 'Flota' },
  { id: 'supervisor', emoji: '👷', label: 'Supervisor' },
];

const PLANES = [
  {
    nombre: 'Plan Básico',
    icono: '👤',
    precio: 'Bs 90 / mes',
    popular: false,
    beneficios: ['Registro de viajes', 'Notificaciones básicas', 'Soporte en línea'],
  },
  {
    nombre: 'Plan Estándar',
    icono: '🚛',
    precio: 'Bs 400 / mes',
    popular: true,
    beneficios: ['Control de flotas', 'Rutas optimizadas', 'Reportes mensuales'],
  },
  {
    nombre: 'Plan Empresarial',
    icono: '🏢',
    precio: 'Bs 1000 / mes',
    popular: false,
    beneficios: ['Licencias ilimitadas', 'Soporte prioritario', 'Analítica avanzada'],
  },
];

export default function Planes({ usuarioRegistrado, onSuscribirPlan, onVolverInicio }) {
  const [planParaSuscribir, setPlanParaSuscribir] = useState(null);
  const [formPlan, setFormPlan] = useState({
    correo: '',
    celular: '',
    nombreTransportista: '',
    ci: '',
    metodoPago: 'QR Simple / Transferencia',
    avatar: AVATARES_PERFIL[0].emoji,
  });

  const actualizarCampo = (campo, valor) => {
    setFormPlan((actual) => ({ ...actual, [campo]: valor }));
  };

  const abrirFormularioPlan = (plan) => {
    setFormPlan({
      correo: usuarioRegistrado?.correo || '',
      celular: usuarioRegistrado?.celular || '',
      nombreTransportista: usuarioRegistrado?.nombreTransportista || '',
      ci: usuarioRegistrado?.ci || '',
      metodoPago: usuarioRegistrado?.metodoPago || 'QR Simple / Transferencia',
      avatar: usuarioRegistrado?.avatar || AVATARES_PERFIL[0].emoji,
    });
    setPlanParaSuscribir(plan);
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!planParaSuscribir) return;

    onSuscribirPlan({
      ...formPlan,
      planNombre: planParaSuscribir.nombre,
      planPrecio: planParaSuscribir.precio,
    });
    setPlanParaSuscribir(null);
  };

  return (
    <main id="planes" className="plans-section plans-page-view">
      <div className="plans-top-bar">
        <button type="button" className="back-home-btn" onClick={onVolverInicio}>
          ← Volver a Inicio
        </button>
      </div>

      <section className="card-box" aria-labelledby="titulo-planes">
        <div className="card-header-dark space-between">
          <span id="titulo-planes">⭐ Nuestros Planes</span>
          <small>Elige el plan ideal para ti</small>
        </div>

        <div className="plans-grid">
          {PLANES.map((plan) => {
            const esActivo = usuarioRegistrado?.planNombre === plan.nombre;

            return (
              <article
                key={plan.nombre}
                className={`plan-card ${plan.popular ? 'popular' : ''} ${esActivo ? 'selected' : ''}`}
              >
                {plan.popular && <div className="badge-popular">Más Popular</div>}
                <h3>{plan.nombre}</h3>
                <div className="plan-icon" aria-hidden="true">{plan.icono}</div>
                <ul>
                  {plan.beneficios.map((beneficio) => (
                    <li key={beneficio}>✔ {beneficio}</li>
                  ))}
                </ul>
                <div className="plan-price">{plan.precio}</div>
                <button
                  type="button"
                  className={plan.popular ? 'btn-primary full' : 'btn-outline full'}
                  onClick={() => abrirFormularioPlan(plan)}
                >
                  {esActivo ? 'Plan Activo ✓' : 'Seleccionar'}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {planParaSuscribir && (
        <div className="auth-backdrop" onClick={() => setPlanParaSuscribir(null)}>
          <div className="auth-modal plan-modal" onClick={(e) => e.stopPropagation()}>
            <div className="plan-modal-header">
              <h3>Suscribirse a {planParaSuscribir.nombre}</h3>
              <span className="plan-modal-price">{planParaSuscribir.precio}</span>
            </div>

            <form onSubmit={manejarEnvio}>
              <label className="field-label">Escoge tu avatar de perfil:</label>
              <div className="avatar-selector-grid">
                {AVATARES_PERFIL.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    className={`avatar-option ${formPlan.avatar === av.emoji ? 'is-chosen' : ''}`}
                    onClick={() => actualizarCampo('avatar', av.emoji)}
                  >
                    <span className="avatar-emoji">{av.emoji}</span>
                    <span className="avatar-name">{av.label}</span>
                  </button>
                ))}
              </div>

              <input
                type="text"
                placeholder="Nombre del transportista"
                value={formPlan.nombreTransportista}
                onChange={(e) => actualizarCampo('nombreTransportista', e.target.value)}
                required
              />

              <div className="two-inputs-row">
                <input
                  type="text"
                  placeholder="CI (Cédula de Identidad)"
                  value={formPlan.ci}
                  onChange={(e) => actualizarCampo('ci', e.target.value)}
                  required
                />
                <input
                  type="tel"
                  placeholder="Número de celular"
                  value={formPlan.celular}
                  onChange={(e) => actualizarCampo('celular', e.target.value)}
                  required
                />
              </div>

              <input
                type="email"
                placeholder="Correo electrónico"
                value={formPlan.correo}
                onChange={(e) => actualizarCampo('correo', e.target.value)}
                required
              />

              <label className="field-label" htmlFor="metodo-pago">Método de pago:</label>
              <select
                id="metodo-pago"
                className="payment-select"
                value={formPlan.metodoPago}
                onChange={(e) => actualizarCampo('metodoPago', e.target.value)}
                required
              >
                <option value="QR Simple / Transferencia">QR Simple / Transferencia Bancaria</option>
                <option value="Tarjeta de Débito / Crédito">Tarjeta de Débito / Crédito</option>
                <option value="Tigo Money">Tigo Money</option>
                <option value="Pago en Efectivo">Pago en Efectivo</option>
              </select>

              <div className="auth-modal-btns">
                <button type="button" className="login-btn" onClick={() => setPlanParaSuscribir(null)}>
                  Cancelar
                </button>
                <button type="submit" className="register-btn">
                  Confirmar Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
