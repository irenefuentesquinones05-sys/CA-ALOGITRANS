import { useState } from 'react';

export default function SeguimientoRutas() {
  const [camion, setCamion] = useState('Camión #1024');
  const [velocidad, setVelocidad] = useState(60);

  const simularMovimiento = () => {
    setVelocidad(Math.floor(Math.random() * (75 - 45 + 1)) + 45);
  };

  return (
    <div className="card-box">
      <div className="card-header-dark space-between">
        <span>📍 Rastreo en Vivo</span>
        <span className="status-online">● En línea</span>
      </div>

      <div className="map-mock">
        <div className="truck-popup">
          <strong>🚚 {camion}</strong>
          <span>Velocidad: {velocidad} km/h</span>
        </div>

        <svg viewBox="0 0 400 160" className="route-line">
          <path
            d="M 20 135 Q 130 120, 210 85 T 370 30"
            fill="none"
            stroke="#39ff14"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="20" cy="135" r="7" fill="#1b5e20" />
          <circle cx="370" cy="30" r="8" fill="#e53935" />
        </svg>

        <div className="map-controls">
          <select value={camion} onChange={(e) => setCamion(e.target.value)}>
            <option>Camión #1024</option>
            <option>Camión #2048</option>
            <option>Camión #3090</option>
          </select>
          <button onClick={simularMovimiento}>Actualizar GPS</button>
        </div>
      </div>
    </div>
  );
}