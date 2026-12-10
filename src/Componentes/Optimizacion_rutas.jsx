
import { useEffect, useState } from 'react';

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap
} from 'react-leaflet';

import L from 'leaflet';

import 'leaflet/dist/leaflet.css';
import './Optimizacion_rutas.css';

// Iconos para el punto de origen y destino
const iconoOrigen = new L.DivIcon({
  className: 'marcador-ruta',
  html: '<div class="punto-origen">A</div>',
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

const iconoDestino = new L.DivIcon({
  className: 'marcador-ruta',
  html: '<div class="punto-destino">B</div>',
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

// Leer los camiones registrados en Gestión de Flotas
function obtenerFlota() {
  try {
    const datos = localStorage.getItem('canaLogiTrans_flotas');
    return datos ? JSON.parse(datos) : [];
  } catch (error) {
    console.error('Error al leer la flota:', error);
    return [];
  }
}

// Buscar las coordenadas de una localidad
async function buscarCoordenadas(lugar) {
  const consulta = `${lugar}, Santa Cruz, Bolivia`;

  const url =
    `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=bo&q=${encodeURIComponent(consulta)}`;

  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error('No se pudo consultar la ubicación.');
  }

  const resultados = await respuesta.json();

  if (!resultados.length) {
    throw new Error(`No se encontró la ubicación: ${lugar}`);
  }

  return [
    Number(resultados[0].lat),
    Number(resultados[0].lon)
  ];
}

// Calcular y comparar las rutas disponibles
async function calcularMejorRuta(origen, destino) {
  const coordenadasOrigen = await buscarCoordenadas(origen);
  const coordenadasDestino = await buscarCoordenadas(destino);

  const [lat1, lon1] = coordenadasOrigen;
  const [lat2, lon2] = coordenadasDestino;

  const url =
    `https://router.project-osrm.org/route/v1/driving/${lon1},${lat1};${lon2},${lat2}?overview=full&geometries=geojson&alternatives=true&steps=false`;

  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error('No se pudieron calcular las rutas.');
  }

  const datos = await respuesta.json();

  if (datos.code !== 'Ok' || !datos.routes?.length) {
    throw new Error('No se encontró una ruta para este recorrido.');
  }

  // Elegir la ruta con menor tiempo estimado
  const mejorRuta = datos.routes.reduce((mejor, actual) => {
    return actual.duration < mejor.duration ? actual : mejor;
  });

  // Convertir coordenadas [longitud, latitud] a [latitud, longitud]
  const puntos = mejorRuta.geometry.coordinates.map(
    ([longitud, latitud]) => [latitud, longitud]
  );

  return {
    puntos,
    distancia: mejorRuta.distance / 1000,
    duracion: mejorRuta.duration / 60,
    alternativas: datos.routes.length
  };
}

// Ajustar el mapa para mostrar toda la ruta
function AjustarMapa({ puntos }) {
  const mapa = useMap();

  useEffect(() => {
    if (puntos && puntos.length > 0) {
      mapa.fitBounds(puntos, {
        padding: [40, 40]
      });
    }
  }, [puntos, mapa]);

  return null;
}

function formatoTiempo(minutos) {
  const horas = Math.floor(minutos / 60);
  const minutosRestantes = Math.round(minutos % 60);

  if (horas === 0) {
    return `${minutosRestantes} minutos`;
  }

  return `${horas} h ${minutosRestantes} min`;
}

export default function OptimizacionRutas({ onVolverInicio }) {
  const [camiones, setCamiones] = useState(obtenerFlota);

  const [camionSeleccionado, setCamionSeleccionado] = useState('');

  const [ruta, setRuta] = useState(null);

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  // Actualizar la lista cuando se abre esta sección
  useEffect(() => {
    const flotaActual = obtenerFlota();

    setCamiones(flotaActual);

    if (flotaActual.length > 0) {
      setCamionSeleccionado(String(flotaActual[0].id));
    }
  }, []);

  const camionActual = camiones.find(
    camion => String(camion.id) === camionSeleccionado
  );

  // Calcular la ruta del camión seleccionado
  async function optimizarRuta() {
    if (!camionActual) {
      setError('Selecciona un camión de la flota.');
      return;
    }

    if (!camionActual.origen || !camionActual.destino) {
      setError('Este camión no tiene origen o destino registrado.');
      return;
    }

    setCargando(true);
    setError('');
    setRuta(null);

    try {
      const resultado = await calcularMejorRuta(
        camionActual.origen,
        camionActual.destino
      );

      setRuta(resultado);
    } catch (err) {
      setError(
        err.message || 'Ocurrió un error al calcular la ruta.'
      );
    } finally {
      setCargando(false);
    }
  }

  // Calcular automáticamente al seleccionar otro camión
  useEffect(() => {
    if (camionSeleccionado && camionActual) {
      optimizarRuta();
    }
    // Se ejecuta cuando cambia el camión seleccionado.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [camionSeleccionado]);

  return (
    <main className="optimizacion-page">

      <header className="optimizacion-header">
        <button onClick={onVolverInicio}>
          ← Volver al inicio
        </button>

        <h1>Optimización de Rutas</h1>

        <p>
        
        </p>
      </header>

      <section className="optimizacion-panel">

        <div className="selector-camion">
          <label htmlFor="seleccionar-camion">
            Seleccionar camión de la flota
          </label>

          <select
            id="seleccionar-camion"
            value={camionSeleccionado}
            onChange={(e) => setCamionSeleccionado(e.target.value)}
          >
            {camiones.length === 0 && (
              <option value="">
                No hay camiones registrados
              </option>
            )}

            {camiones.map((camion) => (
              <option
                key={camion.id}
                value={String(camion.id)}
              >
                Camión #{camion.numero || camion.id} - {camion.chofer}
              </option>
            ))}
          </select>
        </div>

        {camionActual && (
          <div className="datos-recorrido">

            <div className="punto-recorrido">
              <span>📍 Punto de origen</span>
              <strong>{camionActual.origen || 'Sin origen'}</strong>
            </div>

            <div className="flecha-recorrido">
              →
            </div>

            <div className="punto-recorrido">
              <span>🏁 Punto de destino</span>
              <strong>{camionActual.destino || 'Sin destino'}</strong>
            </div>

          </div>
        )}

        <button
          className="boton-optimizar"
          onClick={optimizarRuta}
          disabled={cargando || !camionActual}
        >
          {cargando ? 'Calculando ruta...' : 'Optimizar ruta'}
        </button>

      </section>

      {cargando && (
        <p className="mensaje-cargando">
          Buscando y comparando las rutas disponibles...
        </p>
      )}

      {error && (
        <p className="mensaje-error">
          {error}
        </p>
      )}

      {ruta && (
        <section className="resultado-ruta">

          <h2>Mejor ruta encontrada</h2>

          <div className="resultado-datos">

            <div>
              <strong>{ruta.distancia.toFixed(1)} km</strong>
              <span>Distancia estimada</span>
            </div>

            <div>
              <strong>{formatoTiempo(ruta.duracion)}</strong>
              <span>Tiempo estimado</span>
            </div>

            <div>
              <strong>{ruta.alternativas}</strong>
              <span>Rutas comparadas</span>
            </div>

          </div>

          <p>
            <strong>Ruta recomendada:</strong>{' '}
            {camionActual?.origen} → {camionActual?.destino}
          </p>

        </section>
      )}

      <section className="mapa-optimizacion">

        <MapContainer
          center={[-17.5, -63.3]}
          zoom={8}
          scrollWheelZoom={true}
          className="mapa-rutas"
        >

          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {ruta && (
            <>
              <Polyline
                positions={ruta.puntos}
                pathOptions={{
                  color: '#087b35',
                  weight: 6,
                  opacity: 0.85
                }}
              />

              <Marker
                position={ruta.puntos[0]}
                icon={iconoOrigen}
              >
                <Popup>
                  <strong>Punto de origen</strong>
                  <br />
                  {camionActual?.origen}
                </Popup>
              </Marker>

              <Marker
                position={ruta.puntos[ruta.puntos.length - 1]}
                icon={iconoDestino}
              >
                <Popup>
                  <strong>Punto de destino</strong>
                  <br />
                  {camionActual?.destino}
                </Popup>
              </Marker>

              <AjustarMapa puntos={ruta.puntos} />
            </>
          )}

        </MapContainer>

      </section>

      {camionActual && (
        <section className="detalle-camion">
          <h2>Información del camión</h2>

          <p>
            <strong>Camión:</strong>{' '}
            #{camionActual.numero || camionActual.id}
          </p>

          <p>
            <strong>Chofer:</strong>{' '}
            {camionActual.chofer}
          </p>

          <p>
            <strong>Carga:</strong>{' '}
            {camionActual.carga || 'No registrada'}
          </p>

          <p>
            <strong>Estado:</strong>{' '}
            {camionActual.estado}
          </p>
        </section>
      )}

      {camiones.length === 0 && (
        <p className="mensaje-error">
          Primero debes registrar camiones en Gestión de Flotas.
        </p>
      )}

    </main>
  );
}
