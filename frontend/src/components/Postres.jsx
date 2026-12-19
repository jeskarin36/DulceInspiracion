
import { useEffect, useMemo, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { getPostresReq } from "../api/postres.api";
import {
  Search,
  X,
  ArrowUpRight,
  ArrowRight,
  SlidersHorizontal,
  Sparkles,
  Plus,
  Check,
  CakeSlice,
  ShoppingBag,
} from "lucide-react";
import MarqueeStrip from "./MarqueeStrip";
import { useCurrency } from "../currency";

// =====================================================
// CONFIGURACIÓN
// =====================================================

const HERO_IMAGE = "/Delicias Dulces sobre Mármol Vecino.png";

const CATEGORY_COLORS = [
  { bg: "#F8DF4A", text: "#5C1056", accent: "#E63B8B" },
  { bg: "#E3BBEA", text: "#5C1056", accent: "#23B3A6" },
  { bg: "#23B3A6", text: "#FFF9F6", accent: "#F8DF4A" },
  { bg: "#E63B8B", text: "#FFF9F6", accent: "#F8DF4A" },
  { bg: "#FCE5D7", text: "#5C1056", accent: "#E63B8B" },
];

const CARD_TONES = [
  "bg-[#FFFDFC]",
  "bg-[#FDF9FD]",
  "bg-[#F8FCFB]",
  "bg-[#FFF9FB]",
  "bg-[#FFF9F5]",
];

// =====================================================
// UTILIDADES
// =====================================================

const parseArray = (value) => {
  if (Array.isArray(value)) return value;

  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const normalizeProduct = (product) => ({
  ...product,
  precio: Number(product.precio) || 0,
  ingredientes: parseArray(product.ingredientes),
  tamanos: parseArray(product.tamanos),
});

const normalizeSearchText = (value) =>
  String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const getSizeName = (size) => {
  if (typeof size === "object" && size !== null) {
    return size.nombre || size.tamano || size.name || "Estándar";
  }

  return size || "Estándar";
};

// =====================================================
// TARJETA DE PRODUCTO
// =====================================================

function ProductCard({ product, index, onOpen, onAdd }) {
  const { formatPrice } = useCurrency();
  const color = CATEGORY_COLORS[index % CATEGORY_COLORS.length];
  const [imageError, setImageError] = useState(false);
  const hasMultipleSizes = product.tamanos?.length > 1;
  const cardTone = CARD_TONES[index % CARD_TONES.length];
  const fallbackDescription = product.nombre
    ? `Rico ${product.nombre}`
    : "Producto delicioso";

  return (
    <article className={`group flex h-full min-w-0 flex-col rounded-xl p-2.5 shadow-[0_8px_24px_rgba(53,16,47,.09)] transition-shadow duration-300 hover:shadow-[0_14px_32px_rgba(53,16,47,.14)] sm:p-3 focus-within:ring-2 focus-within:ring-[#F8DF4A] focus-within:ring-offset-4 ${cardTone}`}>

      {/* IMAGEN */}
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#F8EAF5]"
        style={{ backgroundColor: color.bg }}
      >
        <button
          type="button"
          onClick={() => onOpen(product)}
          aria-label={`Ver ${product.nombre}`}
          className="absolute inset-0 z-0"
        >
          {product.imagen_url && !imageError ? (
            <img
              src={product.imagen_url}
              alt={product.nombre}
              loading="lazy"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="grid h-full place-items-center">
              <CakeSlice
                size={65}
                strokeWidth={1}
                style={{ color: color.text }}
              />
            </div>
          )}
        </button>

        {(product.etiqueta || product.badge) && (
          <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-[#5C1056] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-white">
            {product.etiqueta || product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => onOpen(product)}
          aria-label={`Ver detalles de ${product.nombre}`}
          className="absolute bottom-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white text-[#5C1056] shadow-md transition duration-200 hover:bg-[#5C1056] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8DF4A] sm:h-11 sm:w-11"
        >
          <ArrowUpRight size={21} />
        </button>
      </div>

      {/* INFORMACIÓN */}
      <div className="flex flex-1 flex-col px-0 pt-3">

        <h3 className="min-h-10 sm:min-h-12">
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="line-clamp-2 min-h-10 w-full text-left text-[15px] font-semibold leading-5 text-[#35102F] transition hover:text-[#861A4B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#861A4B] sm:text-[17px] sm:leading-6"
          >
            {product.nombre}
          </button>
        </h3>

        <p
          aria-hidden={false}
          className="mt-1 line-clamp-2 min-h-8 text-[12px] leading-4 text-[#51414D] sm:text-[13px] sm:leading-5"
        >
          {product.descripcion || fallbackDescription}
        </p>

        <div className="mt-auto pt-2">
          <div className="mb-2 flex min-h-6 items-center justify-between gap-2">
            <span className="text-[17px] font-bold leading-6 text-[#5C1056]">
              {formatPrice(product.precio)}
            </span>

            <span
              aria-hidden={!product.tamanos?.length}
              className="max-w-[55%] text-right text-[11px] leading-4 text-[#51414D]"
            >
              {product.tamanos?.length
                ? `${product.tamanos.length} presentaciones`
                : "\u00a0"}
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              hasMultipleSizes ? onOpen(product) : onAdd(product)
            }
            aria-label={
              hasMultipleSizes
                ? `Elegir presentación de ${product.nombre}`
                : `Añadir ${product.nombre}`
            }
            className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md border border-[#35102F] bg-[#35102F] px-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#861A4B] hover:border-[#861A4B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8DF4A]"
          >
            <Plus size={15} />
            Añadir
          </button>
        </div>
      </div>
    </article>
  );
}

// =====================================================
// COMPONENTE PRINCIPAL
// =====================================================

export default function ProductosPage() {
  const context = useOutletContext() || {};
  const addToCart = context.addToCart;
  const { formatPrice } = useCurrency();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const [activeCategory, setActiveCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(0);

  const [cartMessage, setCartMessage] = useState("");
  const modalRef = useRef(null);

  // ===================================================
  // CARGAR PRODUCTOS
  // ===================================================

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await getPostresReq({ signal: controller.signal });
        const data = response.data;

        setProducts(
          (Array.isArray(data) ? data : []).map(normalizeProduct)
        );

      } catch {
        if (!controller.signal.aborted) {
          setError(
            "No pudimos conectar con nuestros postres. Inténtalo nuevamente."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [retryCount]);

  // ===================================================
  // MODAL Y NOTIFICACIONES
  // ===================================================

  useEffect(() => {
    if (!selectedProduct) return;

    const dialog = modalRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProduct(null);
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusableElements = dialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement) {
        event.preventDefault();
        dialog.focus();
      } else if (
        event.shiftKey &&
        (document.activeElement === firstElement ||
          !dialog.contains(document.activeElement))
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastElement ||
          !dialog.contains(document.activeElement))
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.body.style.overflow = "hidden";
    dialog?.focus();
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [selectedProduct]);

  useEffect(() => {
    if (!cartMessage) return;

    const timer = window.setTimeout(() => {
      setCartMessage("");
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [cartMessage]);

  // ===================================================
  // CATEGORÍAS DINÁMICAS
  // ===================================================

  const categories = useMemo(() => {
    return [
      ...new Set(
        products.map((product) => product.categoria || "Otros")
      ),
    ];
  }, [products]);

  // ===================================================
  // FILTRADO Y ORDENAMIENTO
  // ===================================================

  const filteredProducts = useMemo(() => {
    const query = normalizeSearchText(searchTerm.trim());

    let result = products.filter((product) => {
      const matchesCategory =
        activeCategory === "Todos" ||
        (product.categoria || "Otros") === activeCategory;

      const searchable = [
        product.nombre,
        product.descripcion,
        product.categoria,
        ...product.ingredientes.map((ingredient) =>
          typeof ingredient === "object" && ingredient !== null
            ? ingredient.nombre || ingredient.name
            : ingredient
        ),
      ];

      const matchesSearch =
        !query ||
        searchable.some((value) => normalizeSearchText(value).includes(query));

      return matchesCategory && matchesSearch;
    });

    if (sortBy === "price-asc") {
      result = [...result].sort(
        (a, b) => a.precio - b.precio
      );
    }

    if (sortBy === "price-desc") {
      result = [...result].sort(
        (a, b) => b.precio - a.precio
      );
    }

    if (sortBy === "name") {
      result = [...result].sort((a, b) =>
        a.nombre.localeCompare(b.nombre, "es")
      );
    }

    return result;
  }, [products, activeCategory, searchTerm, sortBy]);

  // ===================================================
  // ACCIONES
  // ===================================================

  function openProduct(product) {
    setSelectedProduct(product);
    setSelectedSize(0);
  }

function handleAddToCart(product, sizeIndex = 0) {
  if (typeof addToCart !== "function") {
    setCartMessage("No se pudo conectar con el carrito.");
    return;
  }

  const size = product.tamanos?.[sizeIndex];

  const item = {
    id: product.id,
    name: product.nombre,

    // El carrito espera un string porque utiliza .replace()
    price: String(Number(product.precio) || 0),

    image: product.imagen_url || "",
    categoria: product.categoria || "Otros",
    tamano: getSizeName(size),
    cantidad: 1,
  };

  addToCart(item);

  setSelectedProduct(null);
  setCartMessage(`${product.nombre} añadido a tu bolsita`);
}


  function clearFilters() {
    setActiveCategory("Todos");
    setSearchTerm("");
    setSortBy("default");
  }

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <main className="overflow-x-clip bg-[#FFF9F6] text-[#5C1056]">

      {/* =================================================
          01. HERO FOTOGRÁFICO ORIGINAL
      ================================================= */}

      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#250B08] pb-16 pt-28">

        <img
          src={HERO_IMAGE}
          alt="Nuestra selección de postres artesanales"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full origin-left object-cover object-left lg:object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-black/5"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
          <div className="flex flex-col items-center justify-center text-center lg:col-span-8 lg:items-start lg:text-left">
            <div className="mb-10 flex items-center justify-center lg:justify-start">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#F8DF4A]">Hechos a mano, para compartir</span>
            </div>
            <h1 className="max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#FFF9F6] sm:text-6xl lg:text-7xl">
              Un antojo hecho
              <br />
              <span className="text-[#F4A2B9]">con cariño.</span>
            </h1>
            <p className="mt-10 max-w-xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              Descubre postres artesanales preparados en casa con ingredientes frescos y mucho amor.
            </p>
            <a
              href="#catalogo-productos"
              className="group mt-12 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#F8DF4A] px-6 py-3 text-xs font-bold uppercase tracking-wide !text-[#35102F] transition hover:-translate-y-0.5 hover:bg-[#FFF9F6]"
            >
              <span className="!text-[#35102F]">Explorar postres</span>
              <ArrowRight size={16} aria-hidden="true" className="!text-[#35102F] transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================
          02. CINTA AMARILLA DE CATEGORÍAS
      ================================================= */}

     <MarqueeStrip/>
    
     

      {/* =================================================
          04. CATÁLOGO COMPLETO
      ================================================= */}

      <section
        id="catalogo-productos"
        className="scroll-mt-24 border-y border-[#5C1056]/10 bg-[#FFF9F6] px-5 py-16 sm:px-10 sm:py-24 lg:px-16"
      >

        <div className="mx-auto max-w-[1500px]">

          {/* ENCABEZADO */}
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[.16em] text-[#861A4B]">
                Nuestra colección dulce
              </p>

              <h2 className="text-[clamp(2.5rem,5.5vw,5rem)] font-black uppercase leading-[.96] tracking-[-.04em] text-[#5C1056]">
                {activeCategory === "Todos"
                  ? "TODOS LOS"
                  : "NUESTROS"}
                <br />
                <span className="text-[#861A4B]">
                  {activeCategory === "Todos"
                    ? "POSTRES"
                    : activeCategory.toUpperCase()}
                </span>
                <span className="text-[#E63B8B]">.</span>
              </h2>

              <p className="mt-4 max-w-xl text-base leading-7 text-[#5C1056]/75">
                Pequeños antojos preparados para grandes momentos.
              </p>
            </div>

            <div
              aria-live="polite"
              className="flex items-center gap-3 text-sm font-bold text-[#5C1056]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F8DF4A]">
                <Sparkles size={18} />
              </span>

              {loading
                ? "Cargando postres…"
                : `${filteredProducts.length} ${
                    filteredProducts.length === 1 ? "postre" : "postres"
                  }`}
            </div>

          </div>

          {/* BÚSQUEDA Y ORDENAMIENTO */}
          <div className="mb-8 flex flex-col gap-4 rounded-[22px] border border-[#5C1056]/10 bg-white p-3 shadow-[0_8px_30px_rgba(92,16,86,.08)] sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:p-3">

            <div className="flex min-h-12 flex-1 items-center gap-3 rounded-full bg-[#F8EAF5] px-5 sm:max-w-md">

              <Search
                size={18}
                className="shrink-0 text-[#5C1056]/60"
              />

              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Buscar un antojo..."
                aria-label="Buscar postres"
                className="w-full bg-transparent text-base text-[#35102F] outline-none placeholder:text-[#5C1056]/70"
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Limpiar búsqueda"
                >
                  <X size={17} />
                </button>
              )}

            </div>

            <div className="flex items-center gap-3 px-3 sm:px-5">

              <SlidersHorizontal
                size={17}
                className="shrink-0"
              />

              <label
                htmlFor="ordenar-postres"
                className="text-xs font-black uppercase tracking-wider"
              >
                Ordenar:
              </label>

              <select
                id="ordenar-postres"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="min-w-0 flex-1 bg-transparent py-3 text-sm font-semibold text-[#35102F] outline-none sm:flex-none"
              >
                <option value="default">Recomendados</option>
                <option value="price-asc">Menor precio</option>
                <option value="price-desc">Mayor precio</option>
                <option value="name">Nombre A-Z</option>
              </select>

            </div>
          </div>

          {/* FILTROS DE CATEGORÍA */}
          <div
            role="group"
            aria-label="Filtrar postres por categoría"
            className="mb-9 flex flex-wrap items-center gap-2"
          >

            <button
              type="button"
              onClick={() => setActiveCategory("Todos")}
              aria-pressed={activeCategory === "Todos"}
              className={`rounded-full px-4 py-2.5 text-[11px] font-black uppercase tracking-wide transition ${
                activeCategory === "Todos"
                  ? "bg-[#F8DF4A] text-[#35102F]"
                  : "border border-[#5C1056]/10 bg-white text-[#5C1056] hover:bg-[#F8EAF5]"
              }`}
            >
              Todos
            </button>

            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`rounded-full px-4 py-2.5 text-[11px] font-black uppercase tracking-wide transition ${
                  activeCategory === category
                    ? "bg-[#F8DF4A] text-[#35102F]"
                    : "border border-[#5C1056]/10 bg-white text-[#5C1056] hover:bg-[#F8EAF5]"
                }`}
              >
                {category}
              </button>
            ))}

          </div>

          {/* CARGANDO */}
          {loading && (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">

              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="aspect-[4/3] rounded-lg bg-[#E3BBEA]" />
                  <div className="mt-3 h-10 rounded bg-[#E3BBEA]" />
                  <div className="mt-1 h-8 rounded bg-[#E3BBEA]/70" />
                  <div className="mt-2 h-6 rounded bg-[#E3BBEA]/50" />
                  <div className="mt-2 h-10 rounded bg-[#E3BBEA]/50" />
                </div>
              ))}

            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="rounded-[30px] bg-[#FFF9F6] px-5 py-20 text-center">

              <CakeSlice
                size={55}
                className="mx-auto text-[#E63B8B]"
              />

              <h3 className="mt-5 font-serif text-3xl font-bold">
                Algo salió mal.
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm text-[#5C1056]/65">
                {error}
              </p>

              <button
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
                className="mt-6 rounded-full bg-[#5C1056] px-7 py-3 text-xs font-black uppercase text-white transition hover:bg-[#E63B8B]"
              >
                Reintentar
              </button>

            </div>
          )}

          {/* SIN RESULTADOS */}
          {!loading && !error && filteredProducts.length === 0 && (
            <div className="rounded-[30px] bg-[#FFF9F6] px-5 py-20 text-center">

              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#F8DF4A]">
                <Search size={32} />
              </div>

              <h3 className="mt-6 text-3xl font-black uppercase">
                NO ENCONTRAMOS
                <br />
                ESE ANTOJO<span className="text-[#E63B8B]">.</span>
              </h3>

              <p className="mt-3 text-sm text-[#5C1056]/65">
                Prueba con otra búsqueda o descubre toda nuestra colección.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 rounded-full bg-[#5C1056] px-7 py-3 text-xs font-black uppercase text-white transition hover:bg-[#E63B8B]"
              >
                Ver todos los postres
              </button>

            </div>
          )}

          {/* PRODUCTOS */}
          {!loading && !error && filteredProducts.length > 0 && (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">

              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id ?? `${product.nombre}-${index}`}
                  product={product}
                  index={index}
                  onOpen={openProduct}
                  onAdd={(item) => handleAddToCart(item, 0)}
                />
              ))}

            </div>
          )}

        </div>
      </section>

      {/* =================================================
          05. BANNER FINAL
      ================================================= */}

      {!loading && !error && (
        <section className="relative overflow-hidden bg-[#F8DF4A] px-5 py-20 sm:px-10 sm:py-28 lg:px-16">

          <div
            aria-hidden="true"
            className="absolute -right-20 -top-24 h-80 w-80 rounded-full border-[35px] border-[#E3BBEA]/70"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#23B3A6]/20"
          />

          <div className="relative mx-auto flex max-w-[1400px] flex-col justify-between gap-10 md:flex-row md:items-center">

            <div>
              <p className="mb-4 text-[10px] font-black uppercase tracking-[.22em]">
                ¿Listo para endulzar tu día?
              </p>

              <h2 className="max-w-[850px] text-[clamp(2.8rem,7vw,6rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]">
                <span className="block pb-[0.12em]">¿Y SI PEDIMOS</span>
                <span className="block">ALGO DULCE<span className="text-[#E63B8B]">?</span></span>
              </h2>
            </div>

            <div className="max-w-sm">

              <p className="text-sm leading-7 text-[#5C1056]/80">
                ¿Tienes una celebración o un antojo especial?
                Escríbenos y te ayudamos a preparar tu pedido.
              </p>

              <a
                href="https://wa.me/584147654321"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-3 rounded-full border-0 bg-[#5C1056] px-8 py-4 text-[11px] font-black uppercase tracking-wider !text-white shadow-[0_10px_24px_rgba(92,16,86,.22)] transition hover:-translate-y-1 hover:bg-[#3B0937]"
              >
                <span className="!text-white">Hablemos por WhatsApp</span>
                <ArrowUpRight size={16} className="!text-white" />
              </a>

            </div>

          </div>
        </section>
      )}

      {/* =================================================
          06. MODAL DE PRODUCTO
      ================================================= */}

      {selectedProduct && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#35102F]/80 p-3 backdrop-blur-[2px] sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProduct(null);
            }
          }}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            aria-describedby="product-modal-description"
            ref={modalRef}
            tabIndex={-1}
            className="relative my-auto grid w-full max-w-[1040px] overflow-hidden rounded-lg bg-[#FFF8FB] shadow-[0_24px_70px_rgba(53,16,47,.32)] outline-none md:grid-cols-[1.08fr_.92fr]"
          >

            {/* CERRAR */}
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Cerrar detalles"
              className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center border border-black/10 bg-white text-[#35102F] transition hover:bg-[#35102F] hover:text-white"
            >
              <X size={19} />
            </button>

            {/* IMAGEN */}
            <div className="relative h-[320px] overflow-hidden bg-[#F3D8E9] sm:h-[400px] md:h-[520px]">
              {selectedProduct.imagen_url ? (
                <img
                  src={selectedProduct.imagen_url}
                  alt={selectedProduct.nombre}
                  className="h-full w-full object-contain p-6"
                />
              ) : (
                <CakeSlice
                  size={90}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#5C1056]/40"
                />
              )}
            </div>

            {/* INFORMACIÓN */}
            <div className="flex min-h-0 flex-col px-6 py-7 sm:px-9 sm:py-8">

              <p className="pr-10 text-[11px] font-bold uppercase tracking-[.12em] text-[#861A4B]">
                {selectedProduct.categoria || "Nuestra repostería"}
              </p>

              <h2
                id="product-modal-title"
                className="mt-2 pr-8 text-[27px] font-semibold leading-[1.12] text-[#21151F] sm:text-[30px]"
              >
                {selectedProduct.nombre}
              </h2>

              <p
                id="product-modal-description"
                className="mt-3 text-[14px] leading-6 text-[#625B60]"
              >
                {selectedProduct.descripcion ||
                  "Un delicioso postre artesanal preparado en casa."}
              </p>

              {/* INGREDIENTES */}
              {selectedProduct.ingredientes?.length > 0 && (
                <div className="mt-5">

                  <h3 className="text-[13px] font-semibold text-[#21151F]">
                    Ingredientes
                  </h3>

                  <p className="mt-1 text-[13px] leading-5 text-[#625B60]">
                    {selectedProduct.ingredientes.map((ingredient) =>
                      typeof ingredient === "object"
                        ? ingredient.nombre || ingredient.name
                        : ingredient
                    ).join(", ")}
                  </p>
                </div>
              )}

              {/* TAMAÑOS */}
              {selectedProduct.tamanos?.length > 0 && (
                <div className="mt-5">

                  <h3 className="text-[13px] font-semibold text-[#21151F]">
                    Presentaciones disponibles
                  </h3>

                  <div className="mt-2 grid grid-cols-2 gap-2">

                    {selectedProduct.tamanos.map((size, index) => (
                      <button
                        key={`${getSizeName(size)}-${index}`}
                        type="button"
                        onClick={() => setSelectedSize(index)}
                        aria-pressed={selectedSize === index}
                        className={`border px-3 py-2.5 text-[13px] font-medium transition ${
                          selectedSize === index
                            ? "border-[#861A4B] bg-[#861A4B] text-white"
                            : "border-[#861A4B]/25 bg-white text-[#35102F] hover:border-[#861A4B]"
                        }`}
                      >
                        {getSizeName(size)}
                      </button>
                    ))}

                  </div>
                </div>
              )}

              {/* PRECIO Y CARRITO */}
              <div className="mt-6 border-t border-black/10 pt-5">

                <div className="flex items-end justify-between gap-3">

                  <span className="text-[24px] font-semibold leading-none text-[#861A4B]">
                    {formatPrice(selectedProduct.precio)}
                  </span>

                  <span className="pb-0.5 text-[11px] font-medium text-[#168C81]">Disponible</span>

                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleAddToCart(selectedProduct, selectedSize)
                  }
                  className="mt-4 flex h-12 w-full items-center justify-center gap-2 bg-[#861A4B] px-5 text-[14px] font-semibold text-white transition hover:bg-[#35102F]"
                >
                  <ShoppingBag size={17} />
                  Añadir al carrito
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="mt-3 w-full py-2 text-[10px] font-bold uppercase tracking-wider text-[#5C1056]/55 transition hover:text-[#E63B8B]"
                >
                  Seguir explorando
                </button>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================
          07. NOTIFICACIÓN DEL CARRITO
      ================================================= */}

      {cartMessage && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[150] flex w-[calc(100%-32px)] max-w-md -translate-x-1/2 items-center gap-3 rounded-full bg-[#5C1056] px-5 py-4 text-xs font-bold text-white shadow-2xl"
        >

          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#23B3A6]">
            <Check size={17} />
          </span>

          <span className="flex-1">
            {cartMessage}
          </span>

          <button
            type="button"
            onClick={() => setCartMessage("")}
            aria-label="Cerrar notificación"
          >
            <X size={16} />
          </button>

        </div>
      )}

    </main>
  );
}
