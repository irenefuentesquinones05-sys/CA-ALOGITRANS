
import { useEffect, useState } from 'react';
import './Gestion_Flotas.css';

// Estados disponibles para cada camión
const estadosDisponibles = ['En carga', 'En ruta', 'Entregado'];

// Camiones iniciales
const camionesIniciales = [
  {
    id: 1,
    numero: 'Camión #1024',
    chofer: 'Carlos Mendoza',
    carga: '28 TN',
    origen: 'Montero',
    destino: 'Yapacaní',
    estado: 'En carga'
  },
  {
    id: 2,
    numero: 'Camión #2048',
    chofer: 'Luis Rojas',
    carga: '30 TN',
    origen: 'Santa Cruz',
    destino: 'Montero',
    estado: 'En ruta'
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

export default function GestionFlotas({ onVolverInicio }) {

  // Cargar los camiones guardados en el navegador
  const [camiones, setCamiones] = useState(() => {
    try {
      const guardados = localStorage.getItem('canaLogiTrans_flotas');
      return guardados ? JSON.parse(guardados) : camionesIniciales;
    } catch {
      return camionesIniciales;
    }
  });

  const [formulario, setFormulario] = useState(formularioVacio);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [idEditando, setIdEditando] = useState(null);

  // Guardar automáticamente los cambios
  useEffect(() => {
    localStorage.setItem('canaLogiTrans_flotas', JSON.stringify(camiones));
  }, [camiones]);

  // Calcular las cantidades de cada estado
  const totalCamiones = camiones.length;
  const totalCarga = camiones.filter(c => c.estado === 'En carga').length;
  const totalRuta = camiones.filter(c => c.estado === 'En ruta').length;
  const totalEntregados = camiones.filter(c => c.estado === 'Entregado').length;

  // Actualizar los campos del formulario
  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setFormulario({
      ...formulario,
      [name]: value
    });
  };

  // Abrir formulario para registrar un camión
  const abrirRegistro = () => {
    setFormulario(formularioVacio);
    setIdEditando(null);
    setMostrarFormulario(true);
  };

  // Registrar o guardar modificaciones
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
      setCamiones(camiones.map(camion =>
        camion.id === idEditando
          ? { ...camion, ...datos }
          : camion
      ));
    } else {
      const nuevoCamion = {
        id: Date.now(),
        ...datos
      };

      setCamiones([...camiones, nuevoCamion]);
    }

    setFormulario(formularioVacio);
    setIdEditando(null);
    setMostrarFormulario(false);
  };

  // Cargar los datos de un camión para editarlo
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

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Eliminar un camión
  const eliminarCamion = (id) => {
    const confirmar = window.confirm(
      '¿Estás seguro de eliminar este camión?'
    );

    if (confirmar) {
      setCamiones(camiones.filter(camion => camion.id !== id));
    }
  };

  // Cambiar el estado de un camión
  const cambiarEstado = (id, nuevoEstado) => {
    setCamiones(camiones.map(camion =>
      camion.id === id
        ? { ...camion, estado: nuevoEstado }
        : camion
    ));
  };

  // Cancelar el formulario
  const cancelarFormulario = () => {
    setFormulario(formularioVacio);
    setIdEditando(null);
    setMostrarFormulario(false);
  };

  // Dibujito correspondiente al estado
  const obtenerIconoEstado = (estado) => {
    if (estado === 'En carga') return '📦';
    if (estado === 'En ruta') return '🛣️';
    return '✅';
  };

  return (
    <div className="flotas-page">

      {/* ENCABEZADO PRINCIPAL */}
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

      {/* TARJETAS DE RESUMEN CON DIBUJOS */}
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
            <h3>Entregados</h3>
            <p>{totalEntregados}</p>
          </div>
        </div>

      </section>

      {/* BOTÓN PARA REGISTRAR CAMIONES */}
      <div className="flotas-acciones">
        <button
          type="button"
          className="btn-registrar"
          onClick={abrirRegistro}
        >
          + Registrar nuevo camión
        </button>
      </div>

      {/* FORMULARIO DE REGISTRO Y EDICIÓN */}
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
                    {estado}
                  </option>
                ))}
              </select>
            </label>

          </div>

          <div className="form-botones">
            <button type="submit" className="btn-guardar">
              {idEditando !== null ? 'Guardar cambios' : 'Registrar camión'}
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

      {/* LISTADO DE UNIDADES REGISTRADAS */}
      <h2 className="titulo-unidades">
        <span></span>
        Unidades registradas
        <span></span>
      </h2>

      {camiones.length === 0 ? (
        <div className="flotas-vacio">
          <div>🚛</div>
          <h3>No hay camiones registrados</h3>
          <p>Presiona "Registrar nuevo camión" para agregar una unidad.</p>
        </div>
      ) : (

        <section className="flotas-grid">

          {camiones.map(camion => (

            <article className="flota-card" key={camion.id}>

              {/* DIBUJO DEL CAMIÓN */}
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

              {/* SELECTOR DE ESTADO */}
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

              {/* BOTONES DE ACCIÓN */}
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
