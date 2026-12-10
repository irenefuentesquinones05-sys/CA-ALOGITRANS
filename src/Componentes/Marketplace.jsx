
import React, { useEffect, useMemo, useState } from "react";
import "./Marketplace.css";

const DATOS_INICIALES = [
  {
    id: 1,
    titulo: "Lote de Caña de Azúcar - Variedad RB 85-5156",
    variedad: "RB 85-5156",
    precio: 180,
    hectareas: 450,
    zona: "Montero",
    ingenio: "Ingenio Guabirá",
    vendedor: "Pedro Alcázar",
    telefono: "59170000001",
    estado: "Lista para corte",
    detalle: "Disponible inmediatamente",
    imagen: "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?w=900",
    verificado: true,
  },
  {
    id: 2,
    titulo: "Caña en Pie - Alta Sacarosa (Zafra 2026)",
    variedad: "SP",
    precio: 185,
    hectareas: 1200,
    zona: "Mineros",
    ingenio: "Ingenio Unagro",
    vendedor: "Agrícola San Antonio",
    telefono: "59170000002",
    estado: "En campo",
    detalle: "Lista para carga",
    imagen: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900",
    verificado: true,
  },
  {
    id: 3,
    titulo: "Caña Cortada en Chata - Lista para Despacho",
    variedad: "UC G",
    precio: 178,
    hectareas: 280,
    zona: "Saavedra",
    ingenio: "Ingenio Guabirá",
    vendedor: "Javier Torrico",
    telefono: "59170000003",
    estado: "En transporte",
    detalle: "Entrega rápida",
    imagen: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=900",
    verificado: true,
  },
  {
    id: 4,
    titulo: "Caña Madura de Excelente Rendimiento",
    variedad: "RB 85-5156",
    precio: 182,
    hectareas: 600,
    zona: "Warnes",
    ingenio: "Ingenio Unagro",
    vendedor: "Luis Fernández",
    telefono: "59170000004",
    estado: "Lista para corte",
    detalle: "Buen rendimiento",
    imagen: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900",
    verificado: true,
  },
  {
    id: 5,
    titulo: "Producción de Caña - Lote Norte",
    variedad: "SP",
    precio: 179,
    hectareas: 350,
    zona: "Montero",
    ingenio: "Ingenio Guabirá",
    vendedor: "María Rodríguez",
    telefono: "59170000005",
    estado: "En campo",
    detalle: "Cosecha próxima",
    imagen: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=900",
    verificado: false,
  },
  {
    id: 6,
    titulo: "Caña Seleccionada para Molienda",
    variedad: "UC G",
    precio: 184,
    hectareas: 800,
    zona: "Mineros",
    ingenio: "Ingenio Unagro",
    vendedor: "Carlos Mendoza",
    telefono: "59170000006",
    estado: "Lista para corte",
    detalle: "Alta sacarosa",
    imagen: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=900",
    verificado: true,
  },
  {
    id: 7,
    titulo: "Lote de Caña con Entrega Coordinada",
    variedad: "RB 85-5156",
    precio: 186,
    hectareas: 500,
    zona: "Saavedra",
    ingenio: "Ingenio Guabirá",
    vendedor: "Esteban Flores",
    telefono: "59170000007",
    estado: "En transporte",
    detalle: "Entrega coordinada",
    imagen: "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?w=900",
    verificado: true,
  },
  {
    id: 8,
    titulo: "Caña en Pie - Producción Agrícola",
    variedad: "SP",
    precio: 181,
    hectareas: 950,
    zona: "Warnes",
    ingenio: "Ingenio Unagro",
    vendedor: "Finca El Paraíso",
    telefono: "59170000008",
    estado: "En campo",
    detalle: "Lote disponible",
    imagen: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900",
    verificado: true,
  },
  {
    id: 9,
    titulo: "Caña Lista para Transporte",
    variedad: "UC G",
    precio: 188,
    hectareas: 420,
    zona: "Montero",
    ingenio: "Ingenio Guabirá",
    vendedor: "Roberto Suárez",
    telefono: "59170000009",
    estado: "En transporte",
    detalle: "Carguío disponible",
    imagen: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=900",
    verificado: false,
  },
  {
    id: 10,
    titulo: "Caña de Azúcar - Buena Calidad",
    variedad: "RB 85-5156",
    precio: 183,
    hectareas: 700,
    zona: "Mineros",
    ingenio: "Ingenio Unagro",
    vendedor: "Agropecuaria San Juan",
    telefono: "59170000010",
    estado: "Lista para corte",
    detalle: "Calidad seleccionada",
    imagen: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=900",
    verificado: true,
  },
  {
    id: 11,
    titulo: "Lote Agrícola de Caña Madura",
    variedad: "SP",
    precio: 187,
    hectareas: 320,
    zona: "Saavedra",
    ingenio: "Ingenio Guabirá",
    vendedor: "José Martínez",
    telefono: "59170000011",
    estado: "En campo",
    detalle: "Lista para cosecha",
    imagen: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900",
    verificado: true,
  },
  {
    id: 12,
    titulo: "Producción de Caña para Zafra",
    variedad: "UC G",
    precio: 180,
    hectareas: 1100,
    zona: "Warnes",
    ingenio: "Ingenio Unagro",
    vendedor: "Hacienda La Esperanza",
    telefono: "59170000012",
    estado: "Lista para corte",
    detalle: "Gran volumen disponible",
    imagen: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=900",
    verificado: true,
  },
  {
    id: 13,
    titulo: "Caña Seleccionada - Lote Mediano",
    variedad: "RB 85-5156",
    precio: 189,
    hectareas: 250,
    zona: "Montero",
    ingenio: "Ingenio Guabirá",
    vendedor: "Marcelo Gutiérrez",
    telefono: "59170000013",
    estado: "En campo",
    detalle: "Acceso disponible",
    imagen: "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?w=900",
    verificado: false,
  },
  {
    id: 14,
    titulo: "Caña para Entrega Inmediata",
    variedad: "SP",
    precio: 185,
    hectareas: 680,
    zona: "Mineros",
    ingenio: "Ingenio Unagro",
    vendedor: "Cooperativa Norte",
    telefono: "59170000014",
    estado: "En transporte",
    detalle: "Despacho coordinado",
    imagen: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=900",
    verificado: true,
  },
  {
    id: 15,
    titulo: "Lote de Caña de Alta Producción",
    variedad: "UC G",
    precio: 190,
    hectareas: 1500,
    zona: "Saavedra",
    ingenio: "Ingenio Guabirá",
    vendedor: "Cañaverales del Norte",
    telefono: "59170000015",
    estado: "Lista para corte",
    detalle: "Volumen para grandes compradores",
    imagen: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900",
    verificado: true,
  },
];

export default function Marketplace({ onVolverInicio }) {
  const [anuncios, setAnuncios] = useState(() => {
    try {
      const guardados = localStorage.getItem("canaLogiTrans_marketplace");
      if (!guardados) return DATOS_INICIALES;
      // Compatibilidad con publicaciones guardadas antes del cambio de unidad.
      return JSON.parse(guardados).map((anuncio) => ({
        ...anuncio,
        hectareas: Number(anuncio.hectareas ?? anuncio.toneladas ?? 0),
      }));
    } catch {
      return DATOS_INICIALES;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("canaLogiTrans_marketplace", JSON.stringify(anuncios));
    } catch (error) {
      console.error("No se pudieron guardar los anuncios. Puede que las imágenes sean demasiado grandes.", error);
      setAviso("No se pudieron guardar todos los cambios. Prueba con imágenes más pequeñas.");
    }
  }, [anuncios]);
  const [busqueda, setBusqueda] = useState("");
  const [zona, setZona] = useState("Todas");
  const [variedad, setVariedad] = useState("Todas");
  const [cantidad, setCantidad] = useState("Todas");
  const [estado, setEstado] = useState("Todos");
  const [pestana, setPestana] = useState("Todos");
  const [favoritos, setFavoritos] = useState([]);
  const [modalPublicar, setModalPublicar] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [imagenArchivo, setImagenArchivo] = useState("");
  const [detalle, setDetalle] = useState(null);
  const [aviso, setAviso] = useState("");

  const [nuevo, setNuevo] = useState({
    titulo: "",
    variedad: "RB 85-5156",
    precio: "",
    hectareas: "",
    zona: "Montero",
    ingenio: "Ingenio Guabirá",
    vendedor: "",
    telefono: "",
    estado: "Lista para corte",
    detalle: "",
    imagen: "",
  });

  const limpiarFiltros = () => {
    setBusqueda("");
    setZona("Todas");
    setVariedad("Todas");
    setCantidad("Todas");
    setEstado("Todos");
  };

  const resultados = useMemo(() => {
    return anuncios.filter((a) => {
      const texto = busqueda.toLowerCase();

      const coincideBusqueda =
        a.titulo.toLowerCase().includes(texto) ||
        a.zona.toLowerCase().includes(texto) ||
        a.variedad.toLowerCase().includes(texto) ||
        a.ingenio.toLowerCase().includes(texto) ||
        a.vendedor.toLowerCase().includes(texto);

      const coincideZona = zona === "Todas" || a.zona === zona;
      const coincideVariedad =
        variedad === "Todas" || a.variedad === variedad;

      const coincideCantidad =
        cantidad === "Todas" ||
        (cantidad === "Menos de 300" && a.hectareas < 300) ||
        (cantidad === "300 a 700" && a.hectareas >= 300 && a.hectareas <= 700) ||
        (cantidad === "Más de 700" && a.hectareas > 700);

      const coincideEstado = estado === "Todos" || a.estado === estado;

      const coincidePestana =
        pestana === "Todos" ||
        (pestana === "Mis publicaciones" && a.propio) ||
        (pestana === "Favoritos" && favoritos.includes(a.id));

      return (
        coincideBusqueda &&
        coincideZona &&
        coincideVariedad &&
        coincideCantidad &&
        coincideEstado &&
        coincidePestana
      );
    });
  }, [anuncios, busqueda, zona, variedad, cantidad, estado, pestana, favoritos]);

  const publicarOferta = (e) => {
    e.preventDefault();

    if (
      !nuevo.titulo.trim() ||
      !nuevo.precio ||
      !nuevo.hectareas ||
      !nuevo.vendedor.trim() ||
      !nuevo.telefono.trim()
    ) {
      return;
    }

    const oferta = {
      ...nuevo,
      id: Date.now(),
      precio: Number(nuevo.precio),
      hectareas: Number(nuevo.hectareas),
      propio: true,
      verificado: false,
      imagen: imagenArchivo || "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900",
    };

    setAnuncios((prev) => [oferta, ...prev]);
    setPestana("Mis publicaciones");
    setModalPublicar(false);
    setImagenArchivo("");
    setNuevo({
      titulo: "",
      variedad: "RB 85-5156",
      precio: "",
      hectareas: "",
      zona: "Montero",
      ingenio: "Ingenio Guabirá",
      vendedor: "",
      telefono: "",
      estado: "Lista para corte",
      detalle: "",
      imagen: "",
    });
    setAviso("¡Tu oferta fue publicada correctamente!");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const abrirEdicion = (oferta) => {
    setNuevo({
      titulo: oferta.titulo || "",
      variedad: oferta.variedad || "RB 85-5156",
      precio: String(oferta.precio ?? ""),
      hectareas: String(oferta.hectareas ?? ""),
      zona: oferta.zona || "Montero",
      ingenio: oferta.ingenio || "Ingenio Guabirá",
      vendedor: oferta.vendedor || "",
      telefono: oferta.telefono || "",
      estado: oferta.estado || "Lista para corte",
      detalle: oferta.detalle || "",
      imagen: oferta.imagen || "",
    });
    setImagenArchivo(oferta.imagen || "");
    setEditandoId(oferta.id);
    setDetalle(null);
    setModalPublicar(true);
  };

  const guardarEdicion = (e) => {
    e.preventDefault();
    const actualizados = anuncios.map((a) => a.id === editandoId ? {
      ...a,
      ...nuevo,
      precio: Number(nuevo.precio),
      hectareas: Number(nuevo.hectareas),
      imagen: imagenArchivo || a.imagen,
    } : a);
    setAnuncios(actualizados);
    setModalPublicar(false);
    setEditandoId(null);
    setImagenArchivo("");
    setNuevo({
      titulo: "", variedad: "RB 85-5156", precio: "", hectareas: "",
      zona: "Montero", ingenio: "Ingenio Guabirá", vendedor: "", telefono: "",
      estado: "Lista para corte", detalle: "", imagen: "",
    });
    setAviso("Los datos de la publicación fueron actualizados.");
  };

  const seleccionarImagen = (archivo) => {
    if (!archivo) return;
    if (!archivo.type.startsWith("image/")) {
      setAviso("Selecciona un archivo de imagen válido.");
      return;
    }
    if (archivo.size > 2 * 1024 * 1024) {
      setAviso("La imagen debe pesar menos de 2 MB para poder guardarse.");
      return;
    }
    const lector = new FileReader();
    lector.onload = () => setImagenArchivo(String(lector.result));
    lector.readAsDataURL(archivo);
  };

  const cambiarFavorito = (id) => {
    setFavoritos((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const whatsappLink = (oferta) => {
    const mensaje = `Hola ${oferta.vendedor}, estoy interesado en su oferta: ${oferta.titulo}. Precio: Bs ${oferta.precio} por hectárea.`;
    return `https://wa.me/${oferta.telefono}?text=${encodeURIComponent(mensaje)}`;
  };

  return (
    <div className="mp-page">
      <header className="mp-header">
        <div className="mp-header-inner">
          <div className="mp-heading">
            <h1>Mercado Cañero - Compra y Venta de Caña</h1>
            <p>
              Publica tu producción o encuentra lotes de caña listos para
              entrega y molienda
            </p>
          </div>

          <div className="mp-header-buttons">
            <button
              className="mp-btn-publicar"
              onClick={() => setModalPublicar(true)}
            >
              <span>＋</span> Publicar mi Caña (Vender)
            </button>

            <button
              className="mp-btn-buscar"
              onClick={() => {
                limpiarFiltros();
                setPestana("Todos");
                document.getElementById("mp-filtros")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              ☷ Buscar Ofertas de Caña
            </button>
          </div>
        </div>
      </header>

      <main className="mp-main">
        {aviso && (
          <div className="mp-aviso-exito">
            <span>{aviso}</span>
            <button onClick={() => setAviso("")}>✕</button>
          </div>
        )}

        <div className="mp-layout">
          <section className="mp-contenido">
            <div className="mp-filtros" id="mp-filtros">
              <div className="mp-search-box">
                <span>⌕</span>
                <input
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  placeholder="Buscar por zona, ingenio cercano o variedad (ej. Montero, Minero, Guabirá...)"
                />
              </div>

              <div className="mp-filter-grid">
                <label>
                  Ubicación
                  <select value={zona} onChange={(e) => setZona(e.target.value)}>
                    <option value="Todas">Todo Santa Cruz</option>
                    <option value="Montero">Montero</option>
                    <option value="Mineros">Mineros</option>
                    <option value="Saavedra">General Saavedra</option>
                    <option value="Warnes">Warnes</option>
                  </select>
                </label>

                <label>
                  Variedad
                  <select
                    value={variedad}
                    onChange={(e) => setVariedad(e.target.value)}
                  >
                    <option value="Todas">Todas las variedades</option>
                    <option value="RB 85-5156">RB 85-5156</option>
                    <option value="SP">SP</option>
                    <option value="UC G">UC G</option>
                  </select>
                </label>

                <label>
                  Cantidad
                  <select
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                  >
                    <option value="Todas">Todas las Hectáreas</option>
                    <option value="Menos de 300">Menos de 300 Ha</option>
                    <option value="300 a 700">300 a 700 Ha</option>
                    <option value="Más de 700">Más de 700 Ha</option>
                  </select>
                </label>

                <label>
                  Estado
                  <select
                    value={estado}
                    onChange={(e) => setEstado(e.target.value)}
                  >
                    <option value="Todos">Todos los estados</option>
                    <option value="Lista para corte">Lista para corte</option>
                    <option value="En campo">En campo</option>
                    <option value="En transporte">En transporte</option>
                  </select>
                </label>
              </div>

              <button className="mp-limpiar" onClick={limpiarFiltros}>
                Limpiar filtros
              </button>
            </div>

            <div className="mp-tabs">
              {["Todos", "Mis publicaciones", "Favoritos"].map((tab) => (
                <button
                  key={tab}
                  className={pestana === tab ? "active" : ""}
                  onClick={() => setPestana(tab)}
                >
                  {tab === "Todos"
                    ? "Todos los anuncios"
                    : tab === "Mis publicaciones"
                      ? "Mis publicaciones"
                      : `Favoritos (${favoritos.length})`}
                </button>
              ))}
            </div>

            <div className="mp-resultados">
              Mostrando <strong>{resultados.length}</strong> ofertas de caña
            </div>

            {resultados.length > 0 ? (
              <div className="mp-grid-cards">
                {resultados.map((oferta) => (
                  <article className="mp-card" key={oferta.id}>
                    <div className="mp-card-image">
                      <img src={oferta.imagen} alt="Producción de caña" />
                      <button className="mp-editar" type="button" onClick={() => abrirEdicion(oferta)} style={{ position: "absolute", left: "10px", top: "10px", zIndex: 2, background: "#176c32", color: "#fff", border: 0, borderRadius: "18px", padding: "7px 12px", cursor: "pointer", fontWeight: 700 }}>✎ Editar</button>
                      <button
                        className={`mp-fav ${favoritos.includes(oferta.id) ? "selected" : ""}`}
                        onClick={() => cambiarFavorito(oferta.id)}
                        title="Agregar a favoritos"
                      >
                        {favoritos.includes(oferta.id) ? "♥" : "♡"}
                      </button>
                      {oferta.propio && (
                        <span className="mp-propio">Mi publicación</span>
                      )}
                    </div>

                    <div className="mp-card-body">
                      <h3>{oferta.titulo}</h3>

                      <div className="mp-price">
                        Bs {oferta.precio}
                        <small> / Hectárea</small>
                      </div>

                      <div className="mp-tags">
                        <span>{oferta.detalle || oferta.estado}</span>
                        <span>{oferta.estado}</span>
                      </div>

                      <div className="mp-info">
                        <p>
                          <span></span>
                          <strong>Volumen:</strong> {oferta.hectareas.toLocaleString("es-BO")} Hectáreas
                        </p>
                        <p>
                          <span></span>
                          <strong>Ubicación:</strong> {oferta.zona} - {oferta.ingenio}
                        </p>
                        <p>
                          <span></span>
                          <strong>Vendedor:</strong> {oferta.vendedor}
                          {oferta.verificado && (
                            <span className="mp-check"> ✓ Verificado</span>
                          )}
                        </p>
                        <p>
                          <span></span>
                          <strong>Variedad:</strong> {oferta.variedad}
                        </p>
                      </div>

                      <div className="mp-card-actions">
                        <a
                          className="mp-whatsapp"
                          href={whatsappLink(oferta)}
                          target="_blank"
                          rel="noreferrer"
                        >
                           Contactar por WhatsApp
                        </a>
                        <button
                          className="mp-detalles"
                          onClick={() => setDetalle(oferta)}
                        >
                          Ver detalles
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mp-empty">
                <span></span>
                <h3>No se encontraron ofertas</h3>
                <p>Prueba cambiando los filtros de búsqueda.</p>
                <button onClick={limpiarFiltros}>Ver todas las ofertas</button>
              </div>
            )}
          </section>

          <aside className="mp-sidebar">
            <div className="mp-vender-card">
              <div className="mp-vender-icon"></div>
              <h3>¿Quieres vender tu caña?</h3>
              <p>
                Publica en 2 minutos: sube los datos de tu campo, indica volumen,
                variedad y precio. Recibe ofertas directamente.
              </p>
              <button onClick={() => setModalPublicar(true)}>
                ＋ Crear Oferta Gratis
              </button>
            </div>

            <div className="mp-ayuda-card">
              <h3>¿Cómo funciona?</h3>
              <p>1. Encuentra una oferta.</p>
              <p>2. Consulta los detalles.</p>
              <p>3. Contacta al productor.</p>
              <p>4. Coordina tu compra.</p>
            </div>
          </aside>
        </div>
      </main>

      <footer className="mp-footer">
        <strong>Hoy en el Mercado:</strong>
        <span>{anuncios.reduce((s, a) => s + a.hectareas, 0).toLocaleString("es-BO")} Hectáreas publicadas</span>
        <i />
        <span>{anuncios.length} Productores y ofertas</span>
        <i />
        <span>{favoritos.length} Favoritos guardados</span>
      </footer>

      {modalPublicar && (
        <div className="mp-modal-overlay" onClick={() => { setModalPublicar(false); setEditandoId(null); setImagenArchivo(""); }}>
          <div className="mp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="mp-modal-header">
              <div>
                <h2>{editandoId ? "Editar publicación" : "Publicar mi oferta de caña"}</h2>
                <p>{editandoId ? "Modifica los datos y la fotografía." : "Completa los datos de tu producción."}</p>
              </div>
              <button onClick={() => { setModalPublicar(false); setEditandoId(null); setImagenArchivo(""); }}>✕</button>
            </div>

            <form onSubmit={editandoId ? guardarEdicion : publicarOferta}>
              <label>
                Nombre de la oferta
                <input
                  required
                  value={nuevo.titulo}
                  onChange={(e) => setNuevo({ ...nuevo, titulo: e.target.value })}
                  placeholder="Ej. Lote de caña madura"
                />
              </label>

              <div className="mp-form-grid">
                <label>
                  Variedad
                  <select
                    value={nuevo.variedad}
                    onChange={(e) => setNuevo({ ...nuevo, variedad: e.target.value })}
                  >
                    <option>RB 85-5156</option>
                    <option>SP</option>
                    <option>UC G</option>
                  </select>
                </label>

                <label>
                  Precio por hectárea (Bs)
                  <input
                    required
                    type="number"
                    min="1"
                    value={nuevo.precio}
                    onChange={(e) => setNuevo({ ...nuevo, precio: e.target.value })}
                    placeholder="180"
                  />
                </label>

                <label>
                  Hectáreas disponibles
                  <input
                    required
                    type="number"
                    min="1"
                    value={nuevo.hectareas}
                    onChange={(e) => setNuevo({ ...nuevo, hectareas: e.target.value })}
                    placeholder="500"
                  />
                </label>

                <label>
                  Zona
                  <select
                    value={nuevo.zona}
                    onChange={(e) => setNuevo({ ...nuevo, zona: e.target.value })}
                  >
                    <option>Montero</option>
                    <option>Mineros</option>
                    <option>Saavedra</option>
                    <option>Warnes</option>
                  </select>
                </label>

                <label>
                  Ingenio
                  <select
                    value={nuevo.ingenio}
                    onChange={(e) => setNuevo({ ...nuevo, ingenio: e.target.value })}
                  >
                    <option>Ingenio Guabirá</option>
                    <option>Ingenio Unagro</option>
                    <option>Otro</option>
                  </select>
                </label>

                <label>
                  Estado
                  <select
                    value={nuevo.estado}
                    onChange={(e) => setNuevo({ ...nuevo, estado: e.target.value })}
                  >
                    <option>Lista para corte</option>
                    <option>En campo</option>
                    <option>En transporte</option>
                  </select>
                </label>
              </div>

              <label>
                Nombre del vendedor
                <input
                  required
                  value={nuevo.vendedor}
                  onChange={(e) => setNuevo({ ...nuevo, vendedor: e.target.value })}
                  placeholder="Nombre completo o empresa"
                />
              </label>

              <label>
                Teléfono de WhatsApp (con código de país)
                <input
                  required
                  type="tel"
                  value={nuevo.telefono}
                  onChange={(e) => setNuevo({ ...nuevo, telefono: e.target.value })}
                  placeholder="59170000000"
                />
              </label>

              <label>
                Descripción adicional
                <textarea
                  rows="3"
                  value={nuevo.detalle}
                  onChange={(e) => setNuevo({ ...nuevo, detalle: e.target.value })}
                  placeholder="Describe tu lote de caña..."
                />
              </label>

              <label>
                Fotografía desde tu dispositivo
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => seleccionarImagen(e.target.files?.[0])}
                />
                <small>Selecciona una imagen JPG, PNG o WEBP (máximo 2 MB).</small>
                {imagenArchivo && (
                  <img
                    src={imagenArchivo}
                    alt="Vista previa"
                    style={{ width: "100%", maxWidth: "220px", maxHeight: "140px", objectFit: "cover", borderRadius: "8px", marginTop: "8px" }}
                  />
                )}
              </label>

              <div className="mp-modal-actions">
                <button type="button" onClick={() => { setModalPublicar(false); setEditandoId(null); setImagenArchivo(""); }}>
                  Cancelar
                </button>
                <button type="submit">{editandoId ? "Guardar cambios" : "Publicar oferta"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {detalle && (
        <div className="mp-modal-overlay" onClick={() => setDetalle(null)}>
          <div className="mp-detail-modal" onClick={(e) => e.stopPropagation()}>
            <button className="mp-detail-close" onClick={() => setDetalle(null)}>
              ✕
            </button>
            <img src={detalle.imagen} alt="Lote de caña" />
            <div className="mp-detail-content">
              <span className="mp-detail-label">OFERTA DE CAÑA</span>
              <h2>{detalle.titulo}</h2>
              <div className="mp-detail-price">
                Bs {detalle.precio} <small>/ Hectárea</small>
              </div>
              <p><strong>Hectáreas:</strong> {detalle.hectareas}</p>
              <button type="button" className="mp-detalles" onClick={() => abrirEdicion(detalle)}>✎ Editar esta publicación</button>
              <p><strong>Variedad:</strong> {detalle.variedad}</p>
              <p><strong>Zona:</strong> {detalle.zona}</p>
              <p><strong>Ingenio:</strong> {detalle.ingenio}</p>
              <p><strong>Estado:</strong> {detalle.estado}</p>
              <p><strong>Vendedor:</strong> {detalle.vendedor}</p>
              <p><strong>Descripción:</strong> {detalle.detalle}</p>
              <a
                href={whatsappLink(detalle)}
                target="_blank"
                rel="noreferrer"
                className="mp-whatsapp mp-detail-contact"
              >
                 Contactar al vendedor por WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
