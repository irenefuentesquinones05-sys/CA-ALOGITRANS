
import { useState } from 'react';

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from 'react-leaflet';

import L from 'leaflet';

import 'leaflet/dist/leaflet.css';
import './Seguimiento_rutas.css';

// Icono de los camiones
const iconoCamion = new L.DivIcon({
  className: 'camion-marcador',
  html: '🚛',
  iconSize: [35, 35],
  iconAnchor: [17, 17]
});

// Coordenadas de ejemplo
const camionesIniciales = [
  {
    id: 1024,
    chofer: 'Carlos Mendoza',
    lugar: 'Montero',
    lat: -17.3387,
    lng: -63.2505,
    estado: 'En ruta'
  },
  {
    id: 2048,
    chofer: 'Luis Rojas',
    lugar: 'Santa Cruz de la Sierra',
    lat: -17.7833,
    lng: -63.1821,
    estado: 'En carga'
  },
  {
    id: 3050,
    chofer: 'Pedro Flores',
    lugar: 'Warnes',
    lat: -17.5103,
    lng: -63.1667,
    estado: 'En ruta'
  },
  {
    id: 4050,
    chofer: 'Juan Pérez',
    lugar: 'Yapacaní',
    lat: -17.4000,
    lng: -63.8833,
    estado: 'Entregado'
  }
];

function MoverMapa({ posicion }) {
  const mapa = useMap();

  const centrar = () => {
    mapa.flyTo(posicion, 10);
  };

  return (
    <button
      className="centrar-mapa"
      onClick={centrar}
    >
      Centrar mapa
    </button>
  );
}

export default function SeguimientoRutas({ onVolverInicio }) {
  const [camiones] = useState(camionesIniciales);

  return (
    <main className="seguimiento-page">

      <header className="seguimiento-header">
        <button onClick={onVolverInicio}>
          ← Volver al inicio
        </button>

        <h1>Seguimiento de Camiones</h1>

        <p>
          Caña LogiTrans - Departamento de Santa Cruz
        </p>
      </header>

      <section className="seguimiento-estadisticas">

        <div>
          <strong>{camiones.length}</strong>
          <span>Camiones registrados</span>
        </div>

        <div>
          <strong>
            {camiones.filter(c => c.estado === 'En ruta').length}
          </strong>
          <span>En ruta</span>
        </div>

        <div>
          <strong>
            {camiones.filter(c => c.estado === 'En carga').length}
          </strong>
          <span>En carga</span>
        </div>

      </section>

      <section className="mapa-contenedor">

        <MapContainer
          center={[-17.5, -63.3]}
          zoom={8}
          scrollWheelZoom={true}
          className="mapa-santa-cruz"
        >

          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {camiones.map((camion) => (
            <Marker
              key={camion.id}
              position={[camion.lat, camion.lng]}
              icon={iconoCamion}
            >
              <Popup>
                <strong>Camión #{camion.id}</strong>
                <br />
                Chofer: {camion.chofer}
                <br />
                Lugar: {camion.lugar}
                <br />
                Estado: {camion.estado}
              </Popup>
            </Marker>
          ))}

          <MoverMapa posicion={[-17.7833, -63.1821]} />

        </MapContainer>

      </section>

      <section className="lista-camiones">
        <h2>Camiones registrados</h2>

        {camiones.map((camion) => (
          <article key={camion.id}>
            <h3>🚛 Camión #{camion.id}</h3>
            <p>Chofer: {camion.chofer}</p>
            <p>Ubicación: {camion.lugar}</p>
            <p>Estado: {camion.estado}</p>
          </article>
        ))}
      </section>

    </main>
  );
}
