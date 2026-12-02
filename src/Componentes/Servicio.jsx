export default function Servicio() {
  const servicios = [
    {
      icono: '📍',
      titulo: 'Seguimiento en Tiempo Real',
      desc: 'Ubica tus camiones en cualquier momento.',
    },
    {
      icono: '🗺️',
      titulo: 'Optimización de Rutas',
      desc: 'Reduce tiempos y costos de transporte.',
    },
    {
      icono: '🚚',
      titulo: 'Gestión de Flotas',
      desc: 'Administra tu flota de forma eficiente.',
    },
    {
      icono: '📊',
      titulo: 'Reportes y Estadísticas',
      desc: 'Analiza tu operación con datos precisos.',
    },
  ];

  return (
    <div>
      <h2 className="section-title">Nuestros Servicios</h2>
      <div className="services-grid">
        {servicios.map((s, i) => (
          <div key={i} className="service-card">
            <div className="service-icon">{s.icono}</div>
            <h3>{s.titulo}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}