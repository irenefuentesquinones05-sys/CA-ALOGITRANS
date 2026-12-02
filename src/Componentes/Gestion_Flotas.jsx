export default function GestionFlotas() {
  const unidades = [
    { id: 'Camión #1024', chofer: 'Carlos Mendoza', carga: '28 Ton', estado: 'En ruta' },
    { id: 'Camión #2048', chofer: 'Luis Rojas', carga: '30 Ton', estado: 'Cargando' },
  ];

  return (
    <div className="card-box" style={{ marginTop: '16px' }}>
      <div className="card-header-dark">🚚 Estado Rápido de Flota</div>
      <div className="fleet-list">
        {unidades.map((u) => (
          <div key={u.id} className="fleet-row">
            <div>
              <strong>{u.id}</strong> — {u.chofer}
            </div>
            <span>
              {u.carga} · <b>{u.estado}</b>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}