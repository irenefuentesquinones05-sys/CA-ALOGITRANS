
import { useEffect, useState } from 'react';
import './ReportesEstadisticas.css';

const CLAVE_FLOTAS = 'canaLogiTrans_flotas';

// Leer los camiones guardados en el navegador
const leerCamiones = () => {
  try {
    const datos = localStorage.getItem(CLAVE_FLOTAS);
    const resultado = datos ? JSON.parse(datos) : [];

    return Array.isArray(resultado) ? resultado : [];
  } catch {
    return [];
  }
};

function ReportesEstadisticas({ onVolverInicio }) {

  const [camiones, setCamiones] = useState(leerCamiones);

  // Actualizar los datos al abrir la sección
  useEffect(() => {
    const actualizarDatos = () => {
      setCamiones(leerCamiones());
    };

    window.addEventListener('storage', actualizarDatos);
    window.addEventListener('focus', actualizarDatos);

    return () => {
      window.removeEventListener('storage', actualizarDatos);
      window.removeEventListener('focus', actualizarDatos);
    };
  }, []);

  // Calcular estadísticas reales
  const totalCamiones = camiones.length;

  const totalCarga = camiones.filter(
    camion => camion.estado === 'En carga'
  ).length;

  const totalRuta = camiones.filter(
    camion => camion.estado === 'En ruta'
  ).length;

  const totalEntregados = camiones.filter(
    camion => camion.estado === 'Entregado'
  ).length;

  const totalConductores = new Set(
    camiones
      .map(camion => camion.chofer?.trim().toLowerCase())
      .filter(Boolean)
  ).size;

  // Calcular porcentajes
  const porcentaje = cantidad => {
    if (totalCamiones === 0) return 0;

    return Math.round((cantidad / totalCamiones) * 100);
  };

  const porcentajeCarga = porcentaje(totalCarga);
  const porcentajeRuta = porcentaje(totalRuta);
  const porcentajeEntregados = porcentaje(totalEntregados);

  // Datos para el gráfico de estados
  const estados = [
    {
      nombre: 'En carga',
      cantidad: totalCarga,
      porcentaje: porcentajeCarga,
      color: '#f0a52e'
    },
    {
      nombre: 'En ruta',
      cantidad: totalRuta,
      porcentaje: porcentajeRuta,
      color: '#388bb5'
    },
    {
      nombre: 'Entregado',
      cantidad: totalEntregados,
      porcentaje: porcentajeEntregados,
      color: '#187b3b'
    }
  ];

  // Crear gráfico circular según los datos reales
  const donutGradient = totalCamiones === 0
    ? '#e5e7eb 0% 100%'
    : `conic-gradient(
        #f0a52e 0% ${porcentajeCarga}%,
        #388bb5 ${porcentajeCarga}% ${porcentajeCarga + porcentajeRuta}%,
        #187b3b ${porcentajeCarga + porcentajeRuta}% 100%
      )`;

  // Exportar los camiones reales a CSV
  const exportarExcel = () => {

    const contenido = [
      [
        'Número de camión',
        'Conductor',
        'Carga',
        'Origen',
        'Destino',
        'Estado'
      ],
      ...camiones.map(camion => [
        camion.numero,
        camion.chofer,
        camion.carga,
        camion.origen,
        camion.destino,
        camion.estado
      ])
    ];

    const escapar = valor =>
      `"${String(valor ?? '').replace(/"/g, '""')}"`;

    const csv = contenido
      .map(fila => fila.map(escapar).join(';'))
      .join('\n');

    const archivo = new Blob(
      ['\uFEFF' + csv],
      { type: 'text/csv;charset=utf-8;' }
    );

    const enlace = document.createElement('a');
    const url = URL.createObjectURL(archivo);

    enlace.href = url;
    enlace.download = 'reportes-cana-logitrans.csv';

    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);

    URL.revokeObjectURL(url);
  };

  const imprimirReporte = () => {
    window.print();
  };

  return (
    <main className="reportes-page">

      {/* ENCABEZADO */}
      <div className="reportes-breadcrumb">
        <button onClick={onVolverInicio}>
          Inicio
        </button>

        <span>›</span>

        <strong>Reportes y Estadísticas</strong>
      </div>

      <section className="reportes-heading">
        <div>
          <h1>Reportes y Estadísticas</h1>

          <p>
            Análisis de la operación y rendimiento
            de la flota de transporte.
          </p>
        </div>
      </section>

      {/* BOTONES */}
      <section className="reportes-filtros">

        <button
          className="btn-exportar"
          onClick={exportarExcel}
        >
          ↓ Exportar Excel
        </button>

        <button
          className="btn-exportar"
          onClick={imprimirReporte}
        >
          🖨 Imprimir / PDF
        </button>

      </section>

      <p className="filtro-confirmacion">
         Información calculada automáticamente a partir
        de los camiones registrados en Gestión de Flotas.
      </p>

      {/* INDICADORES PRINCIPALES */}
      <section className="reportes-kpis">

        <article className="kpi-card">
          <div className="kpi-top">
            <span>Total de Camiones</span>
            <span className="kpi-icon">🚛</span>
          </div>

          <h2>
            {totalCamiones}
            <small> Unidades</small>
          </h2>

          <div className="kpi-progress">
            <span
              style={{
                width: totalCamiones > 0 ? '100%' : '0%'
              }}
            />
          </div>

          <div className="kpi-footer">
            <span>Camiones registrados</span>
            <strong>{totalCamiones}</strong>
          </div>
        </article>

        <article className="kpi-card">
          <div className="kpi-top">
            <span>Camiones en Carga</span>
            <span className="kpi-icon">📦</span>
          </div>

          <h2>
            {totalCarga}
            <small> Unidades</small>
          </h2>

          <div className="kpi-progress">
            <span
              style={{ width: `${porcentajeCarga}%` }}
            />
          </div>

          <div className="kpi-footer">
            <span>Porcentaje de la flota</span>
            <strong>{porcentajeCarga}%</strong>
          </div>
        </article>

        <article className="kpi-card">
          <div className="kpi-top">
            <span>Camiones en Ruta</span>
            <span className="kpi-icon">🛣️</span>
          </div>

          <h2>
            {totalRuta}
            <small> Unidades</small>
          </h2>

          <div className="kpi-progress">
            <span
              style={{ width: `${porcentajeRuta}%` }}
            />
          </div>

          <div className="kpi-footer">
            <span>Porcentaje de la flota</span>
            <strong>{porcentajeRuta}%</strong>
          </div>
        </article>

        <article className="kpi-card">
          <div className="kpi-top">
            <span>Entregas Completadas</span>
            <span className="kpi-icon">✅</span>
          </div>

          <h2>
            {totalEntregados}
            <small> Unidades</small>
          </h2>

          <div className="kpi-progress">
            <span
              style={{ width: `${porcentajeEntregados}%` }}
            />
          </div>

          <div className="kpi-footer">
            <span>Porcentaje de la flota</span>
            <strong>{porcentajeEntregados}%</strong>
          </div>
        </article>

      </section>

      {/* GRÁFICOS */}
      <section className="reportes-charts">

        {/* GRÁFICO DE BARRAS */}
        <article className="report-chart chart-volumen">

          <h3>Estado Actual de los Camiones</h3>

          <p>
            Cantidad de unidades según su estado.
          </p>

          <div className="grafica-barras">

            {estados.map((item, index) => (

              <div
                className="barra-columna"
                key={item.nombre}
              >

                <div
                  className="barra"
                  title={`${item.cantidad} camiones`}
                  style={{
                    height: `${Math.max(item.porcentaje, 3)}%`,
                    background: item.color
                  }}
                />

                <small>
                  {item.nombre}
                </small>

                <strong>
                  {item.cantidad}
                </strong>

              </div>

            ))}

          </div>

          <div className="grafica-leyenda">
            <span>
              <i /> Camiones registrados
            </span>
          </div>

        </article>

        {/* GRÁFICO CIRCULAR */}
        <article className="report-chart chart-distribucion">

          <h3>Distribución de la Flota</h3>

          <p>
            Porcentaje de camiones según su estado.
          </p>

          <div className="donut-content">

            <div
              className="donut-chart"
              style={{
                background: donutGradient
              }}
            >
              <div className="donut-center">
                <strong>
                  {totalCamiones}
                </strong>

                <small>
                  Camiones
                </small>
              </div>
            </div>

            <div className="donut-legend">

              {estados.map(item => (

                <div key={item.nombre}>

                  <i
                    style={{
                      background: item.color
                    }}
                  />

                  <span>
                    {item.nombre}
                  </span>

                  <strong>
                    {item.porcentaje}%
                  </strong>

                </div>

              ))}

            </div>

          </div>

        </article>

      </section>

      {/* TABLA DE CAMIONES */}
      <section className="reportes-bottom">

        <article className="report-chart tabla-zonas">

          <h3>Detalle de Unidades Registradas</h3>

          <div className="tabla-scroll">

            <table>

              <thead>
                <tr>
                  <th>Camión</th>
                  <th>Conductor</th>
                  <th>Carga</th>
                  <th>Origen</th>
                  <th>Destino</th>
                  <th>Estado</th>
                </tr>
              </thead>

              <tbody>

                {camiones.length === 0 ? (

                  <tr>
                    <td colSpan="6">
                      No hay camiones registrados.
                    </td>
                  </tr>

                ) : (

                  camiones.map(camion => (

                    <tr key={camion.id}>

                      <td>{camion.numero}</td>

                      <td>{camion.chofer}</td>

                      <td>{camion.carga}</td>

                      <td>{camion.origen}</td>

                      <td>{camion.destino}</td>

                      <td>
                        <strong>
                          {camion.estado}
                        </strong>
                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </article>

        {/* RESUMEN DE CONDUCTORES */}
        <article className="report-chart tiempos-chart">

          <h3>Resumen de Conductores</h3>

          <div className="eficiencia-flota">

            <span>
              Conductores registrados
            </span>

            <strong>
              {totalConductores}
            </strong>

            <p>
              Cantidad de conductores diferentes
              registrados en Gestión de Flotas.
            </p>

          </div>

          <div className="eficiencia-flota">

            <span>
              Unidades con entrega completada
            </span>

            <strong>
              {totalEntregados}
            </strong>

            <p>
              Camiones cuyo estado actual es Entregado.
            </p>

          </div>

        </article>

      </section>

      <footer className="reportes-footer">

        <span>© 2026 Caña LogiTrans</span>

        <span>
          Panel de Reportes y Estadísticas
        </span>

      </footer>

    </main>
  );
}

export default ReportesEstadisticas;
