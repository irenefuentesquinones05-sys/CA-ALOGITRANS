
import { useEffect, useState } from 'react';
import './Gestion_Flotas.css';

// Estados disponibles
const estadosDisponibles = ['En carga', 'En ruta', 'Finalizado'];

// Camiones iniciales
const camionesIniciales = [
  {
    id: 1,
    numero: 'Camión #1024',
    chofer: 'Carlos Mendoza',
    carga: '28 TN',
    origen: 'Montero',
    destino: 'Yapacaní',
    estado: 'En carga',
    horaPartida: null,
    horaLlegada: null
  },
  {
    id: 2,
    numero: 'Camión #2048',
    chofer: 'Luis Rojas',
    carga: '30 TN',
    origen: 'Santa Cruz',
    destino: 'Montero',
    estado: 'En ruta',
    horaPartida: null,
    horaLlegada: null
  }
];

const formularioVacio = {
  numero: '',
  chofer: '',
  carga: '',
  origen: '',
  destino: '',
  estado: 'En carga'
};

// Convertir fechas a formato legible
const formatearFecha = (fecha) => {
  if (!fecha) return 'Pendiente';

  const fechaValida = new Date(fecha);

  if (Number.isNaN(fechaValida.getTime())) {
    return 'No registrada';
  }

  return fechaValida.toLocaleString('es-BO', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });
};

export default function GestionFlotas({ onVolverInicio }) {

  // Cargar camiones guardados
  const [camiones, setCamiones] = useState(() => {
    try {
      const guardados = localStorage.getItem('canaLogiTrans_flotas');

      if (guardados) {
        const datos = JSON.parse(guardados);

        return datos.map((camion) => ({
          ...camion,
          estado:
            camion.estado === 'Entregado'
              ? 'Finalizado'
              : camion.estado,
          horaPartida: camion.horaPartida || null,
          horaLlegada: camion.horaLlegada || null
        }));
      }

      return camionesIniciales;
    } catch {
      return camionesIniciales;
    }
  });

  const [formulario, setFormulario] = useState(formularioVacio);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [idEditando, setIdEditando] = useState(null);

  // Guardar automáticamente
  useEffect(() => {
    localStorage.setItem(
      'canaLogiTrans_flotas',
      JSON.stringify(camiones)
    );
  }, [camiones]);

  // Cantidades
  const totalCamiones = camiones.length;

  const totalCarga = camiones.filter(
    camion => camion.estado === 'En carga'
  ).length;

  const totalRuta = camiones.filter(
    camion => camion.estado === 'En ruta'
  ).length;

  const totalFinalizados = camiones.filter(
    camion => camion.estado === 'Finalizado'
  ).length;

  // Cambiar campos del formulario
  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setFormulario(actual => ({
      ...actual,
      [name]: value
    }));
  };

  // Abrir registro
  const abrirRegistro = () => {
    setFormulario(formularioVacio);
    setIdEditando(null);
    setMostrarFormulario(true);
  };

  // Registrar o editar camión
  const guardarCamion = (e) => {
    e.preventDefault();

    const datos = {
      ...formulario,
      numero: formulario.numero.trim(),
      chofer: formulario.chofer.trim(),
      carga: formulario.carga.trim(),
      origen: formulario.origen.trim(),
      destino: formulario.destino.trim()
    };

    if (idEditando !== null) {
      setCamiones(actuales =>
        actuales.map(camion =>
          camion.id === idEditando
            ? { ...camion, ...datos }
            : camion
        )
      );
    } else {
      const nuevoCamion = {
        id: Date.now(),
        ...datos,
        horaPartida:
          datos.estado === 'En ruta'
            ? new Date().toISOString()
            : null,
        horaLlegada:
          datos.estado === 'Finalizado'
            ? new Date().toISOString()
            : null
      };

      setCamiones(actuales => [...actuales, nuevoCamion]);
    }

    setFormulario(formularioVacio);
    setIdEditando(null);
    setMostrarFormulario(false);
  };

  // Editar camión
  const editarCamion = (camion) => {
    setFormulario({
      numero: camion.numero,
      chofer: camion.chofer,
      carga: camion.carga,
      origen: camion.origen,
      destino: camion.destino,
      estado: camion.estado
    });

    setIdEditando(camion.id);
    setMostrarFormulario(true);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Eliminar camión
  const eliminarCamion = (id) => {
    const confirmar = window.confirm(
      '¿Estás seguro de eliminar este camión?'
    );

    if (confirmar) {
      setCamiones(actuales =>
        actuales.filter(camion => camion.id !== id)
      );
    }
  };

  // CAMBIAR ESTADO Y REGISTRAR HORARIOS AUTOMÁTICAMENTE
  const cambiarEstado = (id, nuevoEstado) => {
    setCamiones(actuales =>
      actuales.map(camion => {
        if (camion.id !== id) return camion;

        const ahora = new Date().toISOString();

        let horaPartida = camion.horaPartida;
        let horaLlegada = camion.horaLlegada;

        // Cuando comienza el viaje
        if (nuevoEstado === 'En ruta') {
          if (camion.estado !== 'En ruta') {
            horaPartida = ahora;
            horaLlegada = null;
          }
        }

        // Cuando termina el viaje
        if (nuevoEstado === 'Finalizado') {
          if (camion.estado !== 'Finalizado') {
            horaLlegada = ahora;

            // Si no tenía hora de partida,
            // también registra la partida.
            if (!horaPartida) {
              horaPartida = ahora;
            }
          }
        }

        return {
          ...camion,
          estado: nuevoEstado,
          horaPartida,
          horaLlegada
        };
      })
    );
  };

  // Cancelar formulario
  const cancelarFormulario = () => {
    setFormulario(formularioVacio);
    setIdEditando(null);
    setMostrarFormulario(false);
  };

  // Icono del estado
  const obtenerIconoEstado = (estado) => {
    if (estado === 'En carga') return '📦';
    if (estado === 'En ruta') return '🛣️';
    return '✅';
  };

  return (
    <div className="flotas-page">

      {/* ENCABEZADO */}
      <header className="flotas-header">
        <div className="flotas-logo">🚛</div>

        <h1>Gestión de Flotas</h1>

        <p>
          Administra y controla tus unidades de transporte.
        </p>

        <button
          type="button"
          className="btn-volver"
          onClick={onVolverInicio}
        >
          ← Volver al inicio
        </button>
      </header>

      {/* RESUMEN */}
      <section className="flotas-resumen">

        <div className="resumen-card">
          <div className="resumen-icono icono-total">🚛</div>
          <div className="resumen-contenido">
            <h3>Total de camiones</h3>
            <p>{totalCamiones}</p>
          </div>
        </div>

        <div className="resumen-card">
          <div className="resumen-icono icono-carga">📦</div>
          <div className="resumen-contenido">
            <h3>En carga</h3>
            <p>{totalCarga}</p>
          </div>
        </div>

        <div className="resumen-card">
          <div className="resumen-icono icono-ruta">🛣️</div>
          <div className="resumen-contenido">
            <h3>En ruta</h3>
            <p>{totalRuta}</p>
          </div>
        </div>

        <div className="resumen-card">
          <div className="resumen-icono icono-entregado">✓</div>
          <div className="resumen-contenido">
            <h3>Finalizados</h3>
            <p>{totalFinalizados}</p>
          </div>
        </div>

      </section>

      {/* REGISTRAR CAMIÓN */}
      <div className="flotas-acciones">
        <button
          type="button"
          className="btn-registrar"
          onClick={abrirRegistro}
        >
          + Registrar nuevo camión
        </button>
      </div>

      {/* FORMULARIO */}
      {mostrarFormulario && (
        <form className="form-flota" onSubmit={guardarCamion}>

          <h2>
            {idEditando !== null
              ? 'Editar información del camión'
              : 'Registrar nuevo camión'}
          </h2>

          <div className="form-grid">

            <label>
              Número o identificación
              <input
                type="text"
                name="numero"
                placeholder="Ej. Camión #3050"
                value={formulario.numero}
                onChange={manejarCambio}
                required
              />
            </label>

            <label>
              Nombre del conductor
              <input
                type="text"
                name="chofer"
                placeholder="Nombre del conductor"
                value={formulario.chofer}
                onChange={manejarCambio}
                required
              />
            </label>

            <label>
              Carga
              <input
                type="text"
                name="carga"
                placeholder="Ej. 25 TN"
                value={formulario.carga}
                onChange={manejarCambio}
                required
              />
            </label>

            <label>
              Origen
              <input
                type="text"
                name="origen"
                placeholder="Lugar de origen"
                value={formulario.origen}
                onChange={manejarCambio}
                required
              />
            </label>

            <label>
              Destino
              <input
                type="text"
                name="destino"
                placeholder="Lugar de destino"
                value={formulario.destino}
                onChange={manejarCambio}
                required
              />
            </label>

            <label>
              Estado
              <select
                name="estado"
                value={formulario.estado}
                onChange={manejarCambio}
              >
                {estadosDisponibles.map(estado => (
                  <option key={estado} value={estado}>
                    {obtenerIconoEstado(estado)} {estado}
                  </option>
                ))}
              </select>
            </label>

          </div>

          <div className="form-botones">
            <button type="submit" className="btn-guardar">
              {idEditando !== null
                ? 'Guardar cambios'
                : 'Registrar camión'}
            </button>

            <button
              type="button"
              className="btn-cancelar"
              onClick={cancelarFormulario}
            >
              Cancelar
            </button>
          </div>

        </form>
      )}

      {/* LISTADO */}
      <h2 className="titulo-unidades">
        <span></span>
        Unidades registradas
        <span></span>
      </h2>

      {camiones.length === 0 ? (
        <div className="flotas-vacio">
          <div>🚛</div>
          <h3>No hay camiones registrados</h3>
          <p>
            Presiona "Registrar nuevo camión" para agregar una unidad.
          </p>
        </div>
      ) : (

        <section className="flotas-grid">

          {camiones.map(camion => (

            <article className="flota-card" key={camion.id}>

              <div className="flota-icono">🚛</div>

              <h3 className="flota-titulo">
                {camion.numero}
              </h3>

              <div className="flota-datos">

                <p>
                  <span>👤</span>
                  <strong>Conductor:</strong> {camion.chofer}
                </p>

                <p>
                  <span>🧳</span>
                  <strong>Carga:</strong> {camion.carga}
                </p>

                <p>
                  <span>📍</span>
                  <strong>Origen:</strong> {camion.origen}
                </p>

                <p>
                  <span>🚩</span>
                  <strong>Destino:</strong> {camion.destino}
                </p>

              </div>

              {/* HORARIOS DEL VIAJE */}
              <div className="flota-horarios">

                <div className="horario-item horario-partida">
                  <span className="horario-icono">🕒</span>

                  <div>
                    <strong>Hora de partida</strong>
                    <p>{formatearFecha(camion.horaPartida)}</p>
                  </div>
                </div>

                <div className="horario-item horario-llegada">
                  <span className="horario-icono">🏁</span>

                  <div>
                    <strong>Hora de llegada</strong>
                    <p>{formatearFecha(camion.horaLlegada)}</p>
                  </div>
                </div>

              </div>

              {/* ESTADO */}
              <div className="flota-estado">
                <strong>Estado actual:</strong>

                <select
                  className={`select-estado ${
                    camion.estado === 'En carga'
                      ? 'estado-carga'
                      : camion.estado === 'En ruta'
                        ? 'estado-ruta'
                        : 'estado-entregado'
                  }`}
                  value={camion.estado}
                  onChange={(e) =>
                    cambiarEstado(camion.id, e.target.value)
                  }
                >
                  {estadosDisponibles.map(estado => (
                    <option key={estado} value={estado}>
                      {obtenerIconoEstado(estado)} {estado}
                    </option>
                  ))}
                </select>
              </div>

              {/* BOTONES */}
              <div className="flota-botones">

                <button
                  type="button"
                  className="btn-editar"
                  onClick={() => editarCamion(camion)}
                >
                  ✏️ Editar
                </button>

                <button
                  type="button"
                  className="btn-eliminar"
                  onClick={() => eliminarCamion(camion.id)}
                >
                  🗑️ Eliminar
                </button>

              </div>

            </article>

          ))}

        </section>
      )}

    </div>
  );
}
