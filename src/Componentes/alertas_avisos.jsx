import React, { useEffect, useMemo, useState } from "react";
import "./alertas_avisos.css";

const RUTAS_Y_ALERTAS = [
  {
    id: 1,
    categoria: "bloqueo",
    estado: "precaucion",
    badge: "PRECAUCIÓN",
    texto: "Alerta: Tránsito lento en Carretera Montero - Minero por trabajos de mantenimiento (Km 12).",
    zona: "Montero - Minero",
    hora: "Hace 2 min",
  },
  {
    id: 2,
    categoria: "precio",
    estado: "despejado",
    badge: "SUBIDA +2.5%",
    texto: "Alza en precio referencial de tonelada en centros de acopio y molienda del norte.",
    zona: "Guabirá / Unagro",
    hora: "Hace 12 min",
  },
  {
    id: 3,
    categoria: "bloqueo",
    estado: "despejado",
    badge: "DESPEJADO",
    texto: "Punto de control habilitado en Cruce Saavedra - Circulación fluida para transporte pesado.",
    zona: "Cruce Saavedra",
    hora: "Hace 25 min",
  },
  {
    id: 4,
    categoria: "bloqueo",
    estado: "demoras",
    badge: "DEMORAS 30 MIN",
    texto: "Bloqueo temporal preventivo en acceso a Ingenio Guabirá por descarga masiva.",
    zona: "Ingenio Guabirá",
    hora: "Hace 40 min",
  },
  {
    id: 5,
    categoria: "precio",
    estado: "despejado",
    badge: "BONIFICACIÓN",
    texto: "Cupos adicionales habilitados para lotes con buen rendimiento de sacarosa.",
    zona: "Mineros",
    hora: "Hace 1 h",
  },
  {
    id: 6,
    categoria: "bloqueo",
    estado: "precaucion",
    badge: "CAMINO HÚMEDO",
    texto: "Precaución en camino vecinal hacia finca Santa Rosa por riego y tránsito de maquinaria.",
    zona: "General Saavedra",
    hora: "Hace 1 h",
  },
  {
    id: 7,
    categoria: "precio",
    estado: "despejado",
    badge: "PRECIO ESTABLE",
    texto: "Diésel Oíl subvencionado a Bs 3.72/L con despacho regular en Surtidor La Cantera.",
    zona: "Montero - Warnes",
    hora: "Hace 2 h",
  },
  {
    id: 8,
    categoria: "bloqueo",
    estado: "demoras",
    badge: "ALTA AFLUENCIA",
    texto: "Surtidor Minero reporta mayor fila de camiones en horario pico de media mañana.",
    zona: "Mineros",
    hora: "Hace 2 h",
  },
  {
    id: 9,
    categoria: "precio",
    estado: "despejado",
    badge: "TURNO DIGITAL",
    texto: "Registro de turnos digital obligatorio y activo para ingreso ordenado a Ingenio Unagro.",
    zona: "Mineros / Unagro",
    hora: "Hace 3 h",
  },
  {
    id: 10,
    categoria: "bloqueo",
    estado: "precaucion",
    badge: "CLIMA ZAFRA",
    texto: "Jornada mayormente soleada hoy (29°C); prever tormentas aisladas el jueves en caminos de tierra.",
    zona: "Norte Cruceño",
    hora: "Hoy",
  },
];

const HISTORICO_7_DIAS = [
  { dia: "Lun", precio: 178 },
  { dia: "Ma", precio: 180 },
  { dia: "Mi", precio: 179 },
  { dia: "Jue", precio: 182 },
  { dia: "Vi", precio: 181 },
  { dia: "Sá", precio: 184 },
  { dia: "Mar", precio: 185 },
];

const PRONOSTICO_3_DIAS = [
  { dia: "Mañana", temp: "31°C", estado: "Soleado", tipoClima: "sol" },
  { dia: "Jueves", temp: "28°C", estado: "Tormentas aisladas (Precaución en caminos de tierra)", tipoClima: "tormenta" },
  { dia: "Viernes", temp: "26°C", estado: "Nublado", tipoClima: "nube" },
];

const OFERTAS_PRODUCTORES = [
  {
    id: 201,
    productor: "Agrícola Santa Rosa",
    zona: "Mineros",
    toneladas: 250,
    precio: 178,
    moneda: "Bs",
    telefono: "59170000002",
    verificado: true,
    variedad: "Caña madura zafra",
  },
  {
    id: 202,
    productor: "Finca El Paraíso",
    zona: "General Saavedra",
    toneladas: 180,
    precio: 179,
    moneda: "Bs",
    telefono: "59170000004",
    verificado: true,
    variedad: "Corte mecanizado listo",
  },
  {
    id: 203,
    productor: "Cooperativa Norte Cañero",
    zona: "Montero - Zona Norte",
    toneladas: 320,
    precio: 180,
    moneda: "Bs",
    telefono: "59170000005",
    verificado: true,
    variedad: "Lote continuo de zafra",
  },
  {
    id: 204,
    productor: "Luis Alberto Rojas",
    zona: "General Saavedra",
    toneladas: 85,
    precio: 182,
    moneda: "Bs",
    telefono: "59170000003",
    verificado: false,
    variedad: "Acceso por camino ripiado",
  },
  {
    id: 205,
    productor: "Hacienda La Esperanza",
    zona: "Warnes",
    toneladas: 210,
    precio: 183,
    moneda: "Bs",
    telefono: "59170000006",
    verificado: true,
    variedad: "Buen rendimiento en campo",
  },
  {
    id: 206,
    productor: "Agropecuaria San Juan",
    zona: "Mineros",
    toneladas: 150,
    precio: 184,
    moneda: "Bs",
    telefono: "59170000007",
    verificado: true,
    variedad: "Carguío diurno habilitado",
  },
  {
    id: 207,
    productor: "Don Carlos Mendoza",
    zona: "Montero - Zona Norte",
    toneladas: 120,
    precio: 185,
    moneda: "Bs",
    telefono: "59170000001",
    verificado: true,
    variedad: "Alta sacarosa",
  },
  {
    id: 208,
    productor: "Estancia Los Ceibos",
    zona: "Montero - Zona Norte",
    toneladas: 290,
    precio: 186,
    moneda: "Bs",
    telefono: "59170000008",
    verificado: true,
    variedad: "Entrega coordinada a ingenio",
  },
  {
    id: 209,
    productor: "Marcelo Gutiérrez",
    zona: "General Saavedra",
    toneladas: 95,
    precio: 187,
    moneda: "Bs",
    telefono: "59170000009",
    verificado: false,
    variedad: "Lote mediano disponible",
  },
  {
    id: 210,
    productor: "Cañaverales del Norte SRL",
    zona: "Warnes",
    toneladas: 400,
    precio: 188,
    moneda: "Bs",
    telefono: "59170000010",
    verificado: true,
    variedad: "Gran volumen para flota",
  },
];

const PREGUNTAS_RAPIDAS = [
  "¿Sigue disponible el lote?",
  "¿Cuál es el punto exacto de carguío?",
  "¿Acepta este precio por todo el tonelaje?",
];

const STORAGE_RUTAS_KEY = "clt_rutas_avisos_v3";
const STORAGE_CHATS_KEY = "clt_chats_productores_v3";

function IconoClima({ tipo, size = 20 }) {
  if (tipo === "sol") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.2" aria-hidden="true">
        <circle cx="12" cy="12" r="4.5" fill="#fbbf24" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeLinecap="round" />
      </svg>
    );
  }
  if (tipo === "tormenta") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.1" aria-hidden="true">
        <path d="M6 16h11a4 4 0 0 0 .5-8A5.5 5.5 0 0 0 7 6.5 4 4 0 0 0 6 16z" fill="#dbeafe" />
        <path d="M13 13l-2 4h3l-2 4" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2.1" aria-hidden="true">
      <path d="M6 18h11a4 4 0 0 0 .5-8A5.5 5.5 0 0 0 7 8.5 4 4 0 0 0 6 18z" fill="#e2e8f0" />
    </svg>
  );
}

export default function AlertasAvisos() {
  const [rutas, setRutas] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_RUTAS_KEY);
      return saved ? JSON.parse(saved) : RUTAS_Y_ALERTAS;
    } catch {
      return RUTAS_Y_ALERTAS;
    }
  });

  const [filtroRutas, setFiltroRutas] = useState("todas");
  const [mostrarTodasRutas, setMostrarTodasRutas] = useState(false);

  const [precioReferencial, setPrecioReferencial] = useState(185);
  const [mostrarHistorial, setMostrarHistorial] = useState(false);
  const [modalIncidenteAbierto, setModalIncidenteAbierto] = useState(false);
  const [estadoNuevoIncidente, setEstadoNuevoIncidente] = useState("precaucion");
  const [textoNuevoIncidente, setTextoNuevoIncidente] = useState("");

  const [zonaFiltroOfertas, setZonaFiltroOfertas] = useState("todas");
  const [busquedaOferta, setBusquedaOferta] = useState("");
  const [mostrarTodasOfertas, setMostrarTodasOfertas] = useState(false);

  const [ofertaChat, setOfertaChat] = useState(null);
  const [textoChat, setTextoChat] = useState("");
  const [chats, setChats] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CHATS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RUTAS_KEY, JSON.stringify(rutas));
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, [rutas]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHATS_KEY, JSON.stringify(chats));
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, [chats]);

  const rutasFiltradas = useMemo(() => {
    if (filtroRutas === "todas") return rutas;
    return rutas.filter((r) => r.categoria === filtroRutas);
  }, [rutas, filtroRutas]);

  const rutasVisibles = useMemo(() => {
    return mostrarTodasRutas ? rutasFiltradas : rutasFiltradas.slice(0, 3);
  }, [rutasFiltradas, mostrarTodasRutas]);

  const handleAgregarIncidente = (e) => {
    e.preventDefault();
    const limpio = textoNuevoIncidente.trim();
    if (!limpio) return;

    const etiquetas = {
      precaucion: "PRECAUCIÓN",
      despejado: "DESPEJADO",
      demoras: "DEMORAS 30 MIN",
    };

    setRutas((prev) => [
      {
        id: Date.now(),
        categoria: estadoNuevoIncidente === "despejado" ? "precio" : "bloqueo",
        estado: estadoNuevoIncidente,
        badge: etiquetas[estadoNuevoIncidente] || "AVISO",
        texto: limpio,
        zona: "Sector Norte",
        hora: "Justo ahora",
      },
      ...prev,
    ]);

    setTextoNuevoIncidente("");
    setModalIncidenteAbierto(false);
  };

  // Gráfico SVG de 7 días
  const svgW = 240;
  const svgH = 74;
  const minEje = 85;
  const maxEje = 195;

  const nodosGrafico = useMemo(() => {
    return HISTORICO_7_DIAS.map((item, idx) => {
      const x = 14 + (idx * (svgW - 26)) / (HISTORICO_7_DIAS.length - 1);
      const pct = (item.precio - minEje) / (maxEje - minEje);
      const y = svgH - 10 - pct * (svgH - 20);
      return { ...item, x, y };
    });
  }, []);

  const puntosPolyline = nodosGrafico.map((n) => `${n.x},${n.y}`).join(" ");
  const puntosArea = `${nodosGrafico[0].x},${svgH - 8} ${puntosPolyline} ${
    nodosGrafico[nodosGrafico.length - 1].x
  },${svgH - 8}`;

  const zonasOfertas = useMemo(() => {
    return ["todas", ...Array.from(new Set(OFERTAS_PRODUCTORES.map((o) => o.zona)))];
  }, []);

  const ofertasOrdenadas = useMemo(() => {
    const q = busquedaOferta.trim().toLowerCase();
    return [...OFERTAS_PRODUCTORES]
      .filter((o) => (zonaFiltroOfertas === "todas" ? true : o.zona === zonaFiltroOfertas))
      .filter((o) => {
        if (!q) return true;
        return (
          o.productor.toLowerCase().includes(q) ||
          o.zona.toLowerCase().includes(q) ||
          o.variedad.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.precio - b.precio);
  }, [zonaFiltroOfertas, busquedaOferta]);

  const ofertasVisibles = useMemo(() => {
    return mostrarTodasOfertas ? ofertasOrdenadas : ofertasOrdenadas.slice(0, 6);
  }, [ofertasOrdenadas, mostrarTodasOfertas]);

  const abrirChatProductor = (oferta) => {
    setOfertaChat(oferta);
    setChats((prev) => {
      if (prev[oferta.id]) return prev;
      return {
        ...prev,
        [oferta.id]: [
          {
            id: Date.now(),
            de: "productor",
            texto: `Hola, soy ${oferta.productor}. Tengo ${oferta.toneladas} Tn disponibles a ${oferta.moneda} ${oferta.precio}/Tn en ${oferta.zona}. ¿En qué te puedo ayudar?`,
            hora: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ],
      };
    });
  };

  const enviarMensajeChat = (rapido) => {
    const contenido = (typeof rapido === "string" ? rapido : textoChat).trim();
    if (!contenido || !ofertaChat) return;

    const idOferta = ofertaChat.id;
    const hora = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    setChats((prev) => ({
      ...prev,
      [idOferta]: [
        ...(prev[idOferta] || []),
        { id: Date.now(), de: "yo", texto: contenido, hora },
      ],
    }));

    if (typeof rapido !== "string") {
      setTextoChat("");
    }

    setTimeout(() => {
      setChats((prev) => ({
        ...prev,
        [idOferta]: [
          ...(prev[idOferta] || []),
          {
            id: Date.now() + 1,
            de: "productor",
            texto: "¡Recibido! Sí, el lote sigue disponible para coordinar el transporte.",
            hora: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ],
      }));
    }, 850);
  };

  const mensajesActuales = ofertaChat ? chats[ofertaChat.id] || [] : [];

  const linkWhatsApp = ofertaChat
    ? `https://wa.me/${ofertaChat.telefono}?text=${encodeURIComponent(
        `Hola ${ofertaChat.productor}, vi su oferta de ${ofertaChat.toneladas} Tn a ${ofertaChat.moneda} ${ofertaChat.precio}/Tn en Caña LogiTrans.`
      )}`
    : "#";

  return (
    <div className="clt-alertas-page">
      {/* CABECERA */}
      <div className="clt-header-banner">
        <div>
          <div className="clt-titulo-con-linea">
            <span className="clt-linea-decor" />
            <h1>Alertas y Avisos en Tiempo Real</h1>
            <span className="clt-linea-decor" />
          </div>
          <p className="clt-subtitulo">
            Estado de rutas, mercado cañero, precios y clima para transportistas y productores
          </p>
        </div>

        <div className="clt-status-bar">
          <span className="clt-chip-hora">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" strokeLinecap="round" />
            </svg>
            Actualizado: Hace 2 min
          </span>
          <span className="clt-chip-live">
            <span className="clt-dot-live" /> Live ({rutas.length + OFERTAS_PRODUCTORES.length} registros)
          </span>
        </div>
      </div>

      {/* GRID DE 4 COLUMNAS */}
      <div className="clt-grid-4">
        {/* 1. NOTICIAS DEL CAMINO Y ESTADO DE RUTAS */}
        <article className="clt-card-panel">
          <div className="clt-card-head">
            <span className="clt-icon-box clt-icon-warn" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2.2">
                <path d="M12 3L2 20h20L12 3z" />
                <path d="M12 9v5M12 17v1" strokeLinecap="round" />
              </svg>
            </span>
            <h2>Noticias del Camino &amp; Estado de Rutas</h2>
          </div>

          <div className="clt-mini-filtros">
            <button
              type="button"
              className={filtroRutas === "todas" ? "clt-mini-btn is-active" : "clt-mini-btn"}
              onClick={() => setFiltroRutas("todas")}
            >
              Todas ({rutas.length})
            </button>
            <button
              type="button"
              className={filtroRutas === "bloqueo" ? "clt-mini-btn is-active" : "clt-mini-btn"}
              onClick={() => setFiltroRutas("bloqueo")}
            >
              Rutas
            </button>
            <button
              type="button"
              className={filtroRutas === "precio" ? "clt-mini-btn is-active" : "clt-mini-btn"}
              onClick={() => setFiltroRutas("precio")}
            >
              Precios
            </button>
          </div>

          <div className="clt-rutas-list">
            {rutasVisibles.map((r) => (
              <div key={r.id} className="clt-ruta-item">
                <p>{r.texto}</p>
                <div className="clt-ruta-meta">
                  <span className={`clt-badge-estado is-${r.estado}`}>{r.badge}</span>
                  <small>{r.hora}</small>
                </div>
              </div>
            ))}
          </div>

          {rutasFiltradas.length > 3 && (
            <button
              type="button"
              className="clt-ver-mas-link"
              onClick={() => setMostrarTodasRutas((prev) => !prev)}
            >
              {mostrarTodasRutas ? "Ver menos reportes" : `Ver los ${rutasFiltradas.length} reportes`}
            </button>
          )}
        </article>

        {/* 2. MERCADO DE LA CAÑA + GRÁFICO */}
        <article className="clt-card-panel">
          <div className="clt-card-head">
            <span className="clt-icon-box clt-icon-green" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#15803d" strokeWidth="2.2">
                <path d="M12 21V9M12 14c-4 0-7-2.5-7-6 3.5 0 7 2 7 6zm0-2c4 0 7-2.5 7-6-3.5 0-7 2-7 6z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h2>
              Mercado de la Caña <span>(Precios por Tonelada)</span>
            </h2>
          </div>

          <div className="clt-metric-main">
            <div className="clt-metric-valor">
              Bs {precioReferencial} <small>/ Tonelada</small>
            </div>
            <div className="clt-metric-delta">↗ +2.5% hoy</div>
            <p className="clt-metric-note">
              Precio promedio en Ingenios (Guabirá, Unagro, Aguai)
            </p>
          </div>

          <div className="clt-chart-box">
            <div className="clt-tendencia-row">
              <span>↗ Tendencia: Alta demanda de molienda en zafra</span>
            </div>
            <div className="clt-chart-label">Tendencia de los últimos 7 días</div>

            <div className="clt-chart-body">
              <div className="clt-y-axis">
                <span>195</span>
                <span>180</span>
                <span>135</span>
                <span>100</span>
                <span>85</span>
              </div>

              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="clt-svg-chart" aria-hidden="true">
                <defs>
                  <linearGradient id="cltAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#16a34a" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#16a34a" stopOpacity="0.03" />
                  </linearGradient>
                </defs>
                <polygon points={puntosArea} fill="url(#cltAreaGrad)" />
                <polyline
                  fill="none"
                  stroke="#15803d"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={puntosPolyline}
                />
                {nodosGrafico.map((n) => (
                  <circle key={n.dia} cx={n.x} cy={n.y} r="3" fill="#14532d" />
                ))}
              </svg>
            </div>

            <div className="clt-x-axis">
              {nodosGrafico.map((n) => (
                <span key={n.dia}>{n.dia}</span>
              ))}
            </div>
          </div>
        </article>

        {/* 3. PRECIOS DEL DIÉSEL & COMBUSTIBLE */}
        <article className="clt-card-panel">
          <div className="clt-card-head">
            <span className="clt-icon-box clt-icon-blue" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2.2">
                <rect x="4" y="4" width="11" height="16" rx="2" />
                <path d="M7 8h5M15 9l3 3v6a2 2 0 0 0 2 2v-7l-3-3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h2>Precios del Diésel &amp; Combustible</h2>
          </div>

          <div className="clt-metric-main">
            <span className="clt-micro-etiqueta">Diésel Oíl:</span>
            <div className="clt-metric-valor">
              Bs 3.72 <small>/ Litro</small>
            </div>
            <p className="clt-metric-note">Precio subvencionado oficial</p>
          </div>

          <div className="clt-alerta-linea ok">
            <span className="clt-bullet-ok" />
            <p>Abastecimiento regular en Surtidores Norte (Montero - Warnes)</p>
          </div>

          <div className="clt-vivo-card">
            <span className="clt-vivo-pill">● Reporte en vivo</span>
            <div className="clt-surtidor-info">
              <strong>Surtidor La Cantera:</strong>
              <span>Fila corta (5 min espera)</span>
            </div>
          </div>

          <div className="clt-alerta-linea warn">
            <span>!</span>
            <p>Aviso: Surtidor Minero reporta alta afluencia de transporte pesado.</p>
          </div>
        </article>

        {/* 4. ESTADO DEL CLIMA & PRONÓSTICO ZAFRA */}
        <article className="clt-card-panel">
          <div className="clt-card-head">
            <span className="clt-icon-box clt-icon-sky" aria-hidden="true">
              <IconoClima tipo="sol" size={19} />
            </span>
            <h2>Estado del Clima &amp; Pronóstico Zafra</h2>
          </div>

          <div className="clt-clima-hero">
            <IconoClima tipo="sol" size={40} />
            <div>
              <div className="clt-clima-temp">29°C</div>
              <div className="clt-clima-desc">Mayormente Soleado</div>
            </div>
          </div>

          <div className="clt-clima-specs">
            Humedad: 62% | Viento: 18 km/h SE | Prob. Lluvia: 10%
          </div>

          <div className="clt-clima-aviso">
            <span>!</span>
            <p>Condiciones óptimas para cosecha y transporte en campo.</p>
          </div>

          <div className="clt-pronostico-box">
            <div className="clt-pronostico-title">Micro pronóstico 3 días</div>
            <div className="clt-pronostico-grid">
              {PRONOSTICO_3_DIAS.map((d) => (
                <div key={d.dia} className="clt-dia-box">
                  <div className="clt-dia-lbl">{d.dia}</div>
                  <div className="clt-dia-ico">
                    <IconoClima tipo={d.tipoClima} size={18} />
                  </div>
                  <div className="clt-dia-tmp">{d.temp}</div>
                  <div className="clt-dia-txt">{d.estado}</div>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>

      {/* BARRA INFERIOR DE AVISOS Y BOTONES */}
      <div className="clt-footer-banner">
        <div className="clt-footer-msg">
          <span className="clt-footer-ico">!</span>
          <div>
            <strong>
              AVISO: Registro de turnos digital obligatorio para ingreso a Ingenio Unagro habilitado
            </strong>
            <p>Clima favorable para el sector norte cruceño</p>
          </div>
        </div>

        <div className="clt-footer-btns">
          <button
            type="button"
            className="clt-btn-verde"
            onClick={() => setModalIncidenteAbierto(true)}
          >
            Reportar Incidente en Ruta
          </button>
          <button
            type="button"
            className="clt-btn-claro"
            onClick={() => setMostrarHistorial((prev) => !prev)}
          >
            Ver Historial de Precios
          </button>
        </div>
      </div>

      {mostrarHistorial && (
        <div className="clt-historial-panel">
          <div className="clt-historial-top">
            <strong>Historial de precios por tonelada (clic para seleccionar):</strong>
            <button type="button" onClick={() => setMostrarHistorial(false)}>
              Cerrar
            </button>
          </div>
          <div className="clt-historial-items">
            {HISTORICO_7_DIAS.map((h) => (
              <button
                key={h.dia}
                type="button"
                className={precioReferencial === h.precio ? "clt-hist-btn activo" : "clt-hist-btn"}
                onClick={() => setPrecioReferencial(h.precio)}
              >
                {h.dia}: Bs {h.precio}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* SECCIÓN DE OFERTAS DE PRODUCTORES + CHAT ESTILO MARKETPLACE / WHATSAPP */}
      <section className="clt-ofertas-seccion">
        <div className="clt-ofertas-top">
          <div>
            <h2>Ofertas de Productores de Caña ({ofertasOrdenadas.length} lotes)</h2>
            <p>Ordenadas automáticamente desde el mejor precio por tonelada.</p>
          </div>

          <div className="clt-ofertas-controles">
            <input
              type="text"
              className="clt-buscar-oferta"
              placeholder="Buscar productor o detalle..."
              value={busquedaOferta}
              onChange={(e) => setBusquedaOferta(e.target.value)}
            />
            <select
              className="clt-select-zona"
              value={zonaFiltroOfertas}
              onChange={(e) => setZonaFiltroOfertas(e.target.value)}
            >
              {zonasOfertas.map((z) => (
                <option key={z} value={z}>
                  {z === "todas" ? "Todas las zonas" : z}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="clt-ofertas-grid">
          {ofertasVisibles.map((oferta, index) => (
            <article key={oferta.id} className="clt-oferta-card">
              <div>
                <div className="clt-oferta-top-row">
                  <span className="clt-oferta-precio">
                    {oferta.moneda} {oferta.precio} <small>/ Tonelada</small>
                  </span>
                  {index === 0 && (
                    <span className="clt-tag-mejor">Mejor precio</span>
                  )}
                </div>

                <h3 className="clt-oferta-productor">
                  {oferta.productor}{" "}
                  {oferta.verificado && (
                    <span className="clt-verificado" title="Productor verificado">
                      ✓
                    </span>
                  )}
                </h3>

                <div className="clt-oferta-detalles">
                  <div>
                    <strong>Zona:</strong> {oferta.zona}
                  </div>
                  <div>
                    <strong>Disponible:</strong> {oferta.toneladas} toneladas
                  </div>
                  <div>
                    <strong>Detalle:</strong> {oferta.variedad}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="clt-btn-preguntar"
                onClick={() => abrirChatProductor(oferta)}
              >
                Preguntar al productor
              </button>
            </article>
          ))}
        </div>

        {ofertasOrdenadas.length > 6 && (
          <div className="clt-centrar-accion">
            <button
              type="button"
              className="clt-btn-claro"
              onClick={() => setMostrarTodasOfertas((prev) => !prev)}
            >
              {mostrarTodasOfertas
                ? "Mostrar menos ofertas"
                : `Ver todas las ${ofertasOrdenadas.length} ofertas`}
            </button>
          </div>
        )}
      </section>

      {/* MODAL PARA REPORTAR INCIDENTE */}
      {modalIncidenteAbierto && (
        <div
          className="clt-modal-backdrop"
          onClick={() => setModalIncidenteAbierto(false)}
        >
          <div className="clt-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Reportar Incidente en Ruta</h3>
            <form onSubmit={handleAgregarIncidente}>
              <label>
                Estado de ruta
                <select
                  value={estadoNuevoIncidente}
                  onChange={(e) => setEstadoNuevoIncidente(e.target.value)}
                >
                  <option value="precaucion">Precaución</option>
                  <option value="despejado">Despejado</option>
                  <option value="demoras">Demoras 30 min</option>
                </select>
              </label>

              <label>
                Descripción del aviso o bloqueo
                <textarea
                  rows="3"
                  placeholder="Ej: Tránsito lento en ingreso a Montero..."
                  value={textoNuevoIncidente}
                  onChange={(e) => setTextoNuevoIncidente(e.target.value)}
                  required
                />
              </label>

              <div className="clt-modal-actions">
                <button
                  type="button"
                  className="clt-btn-claro"
                  onClick={() => setModalIncidenteAbierto(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="clt-btn-verde">
                  Publicar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CHAT FLOTANTE ESTILO MARKETPLACE + WHATSAPP */}
      {ofertaChat && (
        <aside className="clt-chat-drawer">
          <div className="clt-chat-top">
            <div>
              <strong>{ofertaChat.productor}</strong>
              <span>{ofertaChat.zona}</span>
            </div>
            <button
              type="button"
              className="clt-chat-close"
              onClick={() => setOfertaChat(null)}
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="clt-chat-resumen">
            <span>{ofertaChat.toneladas} Tn disponibles</span>
            <strong>
              {ofertaChat.moneda} {ofertaChat.precio} / Tn
            </strong>
          </div>

          <div className="clt-chat-msgs">
            {mensajesActuales.map((msg) => (
              <div
                key={msg.id}
                className={`clt-chat-bubble ${
                  msg.de === "yo" ? "is-yo" : "is-productor"
                }`}
              >
                <p>{msg.texto}</p>
                <span>{msg.hora}</span>
              </div>
            ))}
          </div>

          <div className="clt-chat-rapidos">
            {PREGUNTAS_RAPIDAS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => enviarMensajeChat(q)}
              >
                {q}
              </button>
            ))}
          </div>

          <form
            className="clt-chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              enviarMensajeChat();
            }}
          >
            <input
              type="text"
              placeholder="Escribe tu mensaje al productor..."
              value={textoChat}
              onChange={(e) => setTextoChat(e.target.value)}
            />
            <button type="submit">Enviar</button>
          </form>

          <a
            href={linkWhatsApp}
            target="_blank"
            rel="noreferrer"
            className="clt-chat-wa"
          >
            Continuar en WhatsApp
          </a>
        </aside>
      )}
    </div>
  );
}