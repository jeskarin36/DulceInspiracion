import React, { useState } from 'react';
import { useCurrency } from '../currency';
import { Link, useLocation, useNavigate, useOutletContext } from 'react-router-dom';
import {
  Star, ShoppingCart, ChevronRight, Sparkles,
  Truck, ShieldCheck, Clock, Minus, Plus,
} from 'lucide-react';

/* ============================================================
   MICRO-ILUSTRACIONES DE CATEGORÍA
============================================================ */
function CategoryArt({ category, className = 'h-4 w-4' }) {
  const value = (category || '').toLowerCase();

  if (value.includes('torta') || value.includes('pastel')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M4 13c0-2.8 3.6-5 8-5s8 2.2 8 5l-1.4 6.2c-.2.9-1 1.6-2 1.6H7.4c-1 0-1.8-.7-2-1.6L4 13Z" fill="var(--primary)" />
        <path d="M4 13c0 1.6 3.6 2.9 8 2.9s8-1.3 8-2.9c0-1.6-3.6-2.9-8-2.9s-8 1.3-8 2.9Z" fill="var(--secondary)" opacity="0.55" />
        <circle cx="12" cy="5.4" r="1.7" fill="#E9A52B" />
        <rect x="11.2" y="1.6" width="1.6" height="3.4" rx="0.8" fill="#C98A2E" />
      </svg>
    );
  }
  if (value.includes('quesillo') || value.includes('flan')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <ellipse cx="12" cy="17.5" rx="7.5" ry="2.3" fill="#C98A2E" opacity="0.35" />
        <path d="M6 8c0-1.5 2.7-2.7 6-2.7S18 6.5 18 8v6.6c0 2-2.7 3.4-6 3.4s-6-1.4-6-3.4V8Z" fill="#F1C978" />
        <path d="M6 8c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4" stroke="#C98A2E" strokeWidth="1" />
        <path d="M9 6.4c1-1.6 5-1.6 6 0" stroke="var(--primary)" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (value.includes('gelatina')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M6 9.5c0-.9 2.7-1.6 6-1.6s6 .7 6 1.6l-1.3 8c-.15.9-1 1.6-2 1.6H9.3c-1 0-1.85-.7-2-1.6l-1.3-8Z" fill="var(--secondary)" />
        <path d="M6 9.5c0 1 2.7 1.8 6 1.8s6-.8 6-1.8" stroke="#0E766B" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="10" cy="13.5" r="0.9" fill="#FFFDF8" opacity="0.7" />
        <circle cx="14.3" cy="15.5" r="0.7" fill="#FFFDF8" opacity="0.6" />
      </svg>
    );
  }
  if (value.includes('galleta') || value.includes('cookie')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="7.2" fill="#E3B27C" />
        <circle cx="9" cy="9.5" r="1" fill="#7A4A2B" />
        <circle cx="14.2" cy="9.8" r="0.85" fill="#7A4A2B" />
        <circle cx="15.3" cy="13.6" r="0.9" fill="#7A4A2B" />
        <circle cx="10.2" cy="14.6" r="0.75" fill="#7A4A2B" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="9.5" cy="12" r="5.6" fill="var(--primary)" opacity="0.85" />
      <circle cx="14.6" cy="12" r="5.6" fill="var(--secondary)" opacity="0.75" />
    </svg>
  );
}

export default function DetallePostre() {
  const { formatPrice } = useCurrency();
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useOutletContext();

  const postre = location.state?.postre;
  const productosRecomendados = location.state?.productosRecomendados || [];

  if (!postre) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-md flex-col items-center justify-center px-4 py-20 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--pink-soft)] text-primary">
          <Sparkles className="h-6 w-6" />
        </div>
        <p className="mt-5 font-heading text-xl font-semibold italic text-foreground">
          No encontramos ese postre
        </p>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Puede que se haya movido o ya se haya acabado la tanda.
        </p>
        <button
          onClick={() => navigate('/')}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground transition-all hover:-translate-y-0.5"
        >
          Volver al catálogo
        </button>
      </div>
    );
  }

  const productoActual = {
    ...postre,
    nombre: postre.nombre || postre.name,
    imagen_url: postre.imagen_url || postre.image,
    categoria: postre.categoria || postre.category || 'Postres',
    descripcion: postre.descripcion || postre.description,
    precio: postre.precio || postre.price,
    tamanos: typeof postre.tamanos === 'string'
      ? JSON.parse(postre.tamanos)
      : (postre.tamanos || ["Individual", "Mediana", "Familiar"]),
    ingredientes: typeof postre.ingredientes === 'string'
      ? JSON.parse(postre.ingredientes)
      : (Array.isArray(postre.ingredientes) ? postre.ingredientes : []),
    rating: postre.rating || 5.0,
    disponible: postre.disponible !== undefined ? postre.disponible : true
  };

  const precioLimpio = typeof productoActual.precio === 'string'
    ? productoActual.precio.replace(/[^0-9.-]+/g, "")
    : productoActual.precio;

  const precioNumerico = Number(precioLimpio) || 0;

  const [cantidad, setCantidad] = useState(1);
  const [porcionSeleccionada, setPorcionSeleccionada] = useState(
    productoActual.tamanos.length > 0 ? productoActual.tamanos[0] : ''
  );

  const manejarIncremento = () => setCantidad(prev => prev + 1);
  const manejarDecremento = () => setCantidad(prev => prev > 1 ? prev - 1 : 1);
  const numeroEstrellas = Math.round(Number(productoActual.rating)) || 5;

  const recomendacionesFiltradas = productosRecomendados.filter((item) => {
    const idItem = item.id || item.nombre || item.name;
    const idActual = productoActual.id || productoActual.nombre || productoActual.name;
    const catItem = item.categoria || item.category || 'Postres';

    const esDiferente = idItem !== idActual;
    const mismaCategoria = catItem.toLowerCase() === productoActual.categoria.toLowerCase();

    return esDiferente && mismaCategoria;
  });

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    if (addToCart) {
      addToCart(product);
    }
  };

  return (
    <div className="w-full bg-[var(--cream-soft)]">
      <div className="mx-auto w-full max-w-[1180px] px-3 py-5 sm:px-6 sm:py-7">
        {/* BREADCRUMB */}
        <nav className="mb-4 flex items-center gap-1.5 overflow-x-auto text-[11px] text-muted-foreground">
          <Link to="/" className="whitespace-nowrap hover:text-primary">Inicio</Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <span className="whitespace-nowrap hover:text-primary">{productoActual.categoria}</span>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <span className="max-w-[200px] truncate font-semibold text-foreground">{productoActual.nombre}</span>
        </nav>

        {/* FICHA PRINCIPAL */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.35fr)_430px] lg:gap-12">
          {/* GALERÍA */}
          <div className="min-w-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F3EBEF]">
              {productoActual.imagen_url ? (
                <img src={productoActual.imagen_url} alt={productoActual.nombre} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">Sin imagen disponible</div>
              )}
              {!productoActual.disponible && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#35102F]/55">
                  <span className="rounded-md bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#861A4B]">Agotado por hoy</span>
                </div>
              )}
            </div>
            {productoActual.imagen_url && (
              <div className="mt-3">
                <button type="button" className="h-16 w-16 overflow-hidden rounded-md border-2 border-[#35102F]">
                  <img src={productoActual.imagen_url} alt="" className="h-full w-full object-cover" />
                </button>
              </div>
            )}

            <div className="mt-8">
              <h2 className="text-base font-bold text-[#35102F]">Descripción</h2>
              <p className="mt-2 max-w-2xl text-[14px] leading-6 text-[#51414D]">
                {productoActual.descripcion || `Rico ${productoActual.nombre}, preparado artesanalmente para endulzar tu momento.`}
              </p>
              {productoActual.ingredientes.length > 0 && (
                <div className="mt-5">
                  <h3 className="text-sm font-bold text-[#35102F]">Ingredientes</h3>
                  <p className="mt-1.5 text-sm leading-6 text-[#51414D]">{productoActual.ingredientes.join(', ')}</p>
                </div>
              )}
            </div>
          </div>

          {/* PANEL DE COMPRA */}
          <aside className="lg:sticky lg:top-6 lg:self-start">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.14em] text-[#861A4B]">
              <CategoryArt category={productoActual.categoria} className="h-4 w-4" />
              {productoActual.categoria}
            </span>
            <h1 className="mt-3 text-[28px] font-bold leading-[1.12] text-[#35102F] sm:text-[32px]">
              {productoActual.nombre}
            </h1>
            <div className="mt-2.5 flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[...Array(numeroEstrellas)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#E9A52B] stroke-[#E9A52B]" />
                ))}
              </div>
              <span className="text-xs text-[#51414D]/70">{Number(productoActual.rating).toFixed(1)} · hecho en casa</span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-[22px] font-bold leading-none text-[#5C1056]">{formatPrice(precioNumerico)}</span>
              <span className={`text-xs font-semibold ${productoActual.disponible ? 'text-[#168C81]' : 'text-[#861A4B]'}`}>
                {productoActual.disponible ? 'Disponible' : 'Agotado'}
              </span>
            </div>

            {productoActual.tamanos.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-bold text-[#35102F]">Presentación</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {productoActual.tamanos.map((tamano) => (
                    <button
                      key={tamano}
                      type="button"
                      aria-pressed={porcionSeleccionada === tamano}
                      onClick={() => setPorcionSeleccionada(tamano)}
                      className={`rounded-md border px-3.5 py-2 text-sm font-semibold transition-colors ${
                        porcionSeleccionada === tamano
                          ? 'border-[#35102F] bg-[#35102F] text-white'
                          : 'border-[#35102F]/15 bg-white text-[#35102F] hover:border-[#861A4B]'
                      }`}
                    >
                      {tamano}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 grid gap-2 border-y border-[#35102F]/10 py-4 text-xs text-[#51414D]">
              <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-[#23A99C]" />Delivery propio a tu zona</div>
              <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-[#23A99C]" />Listo en aprox. 24 horas</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#23A99C]" />Hecho a mano, en tandas limitadas</div>
            </div>

            <div className="mt-5 flex gap-3">
              <div className="flex h-11 w-[112px] shrink-0 items-center justify-between rounded-md border border-[#35102F]/15 px-1">
                <button type="button" onClick={manejarDecremento} aria-label="Quitar uno" className="grid h-8 w-8 place-items-center rounded hover:bg-[#F8EAF5]"><Minus className="h-3.5 w-3.5" /></button>
                <span className="text-sm font-bold">{cantidad}</span>
                <button type="button" onClick={manejarIncremento} aria-label="Agregar uno" className="grid h-8 w-8 place-items-center rounded hover:bg-[#F8EAF5]"><Plus className="h-3.5 w-3.5" /></button>
              </div>
              <button
                onClick={(e) => handleAddToCart(postre, e)}
                disabled={!productoActual.disponible}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#35102F] px-3 text-sm font-bold text-white transition hover:bg-[#861A4B] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingCart className="h-4 w-4" />
                Agregar al carrito
              </button>
            </div>
          </aside>
        </div>

        {/* RELACIONADOS */}
        {recomendacionesFiltradas.length > 0 && (
          <div className="mt-10">
            <h2 className="text-lg font-bold text-foreground">Quienes vieron esto también pidieron</h2>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {recomendacionesFiltradas.slice(0, 5).map((prod) => {
                const categoriaProd = prod.category || prod.categoria || 'Postres';
                const nombreProd = prod.name || prod.nombre;
                const imagenProd = prod.image || prod.imagen_url;
                const precioProd = prod.price || prod.precio;

                return (
                  <div
                    key={prod.id || nombreProd}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-md"
                    onClick={() => {
                      navigate('/detallespostre', {
                        state: { postre: prod, productosRecomendados: productosRecomendados }
                      });
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <div className="aspect-square w-full overflow-hidden bg-[var(--cream-dark)]">
                      <img
                        src={imagenProd}
                        alt={nombreProd}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-2.5">
                      <span className="text-[9px] font-bold uppercase tracking-wide text-secondary">
                        {categoriaProd}
                      </span>
                      <h3 className="mt-0.5 line-clamp-2 text-xs font-semibold leading-snug text-foreground">
                        {nombreProd}
                      </h3>
                      <span className="mt-auto pt-2 font-heading text-base font-bold text-primary">
                        {precioProd}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}