import { useEffect, useState } from "react";
import {
  ShoppingCart,
  Heart,
  Search,
  ChevronDown,
  User,
  Menu,
  X,
  LayoutDashboard,
  MessageCircle,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { useCurrency } from "../currency";

export default function Navbar({ cartCount = 0, onOpenCart }) {
  const { currency, changeCurrency, bcv } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const [hasToken, setHasToken] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // ============================================================
  // RUTA ACTIVA
  // ============================================================
  const isActive = (path) => location.pathname === path;

  // ============================================================
  // TOKEN
  // ============================================================
  useEffect(() => {
    const token = localStorage.getItem("token");
    setHasToken(!!token);
  }, []);

  // ============================================================
  // SCROLL
  // ============================================================
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ============================================================
  // CERRAR MENU AL CAMBIAR DE RUTA
  // ============================================================
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // ============================================================
  // NAVEGACIÓN
  // ============================================================
  const goHome = () => {
    navigate("/");
    setIsOpen(false);
  };

  const goCatalog = () => {
    navigate("/catalogo");
    setIsOpen(false);
  };

  const goNosotros = () => {
    navigate("/Nosotros");
    setIsOpen(false);
  };

  const goContact = () => {
    setIsOpen(false);

    if (location.pathname !== "/") {
      navigate("/Contacto");
      setTimeout(() => {
        document.getElementById("contactanos")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 150);
      return;
    }

    document.getElementById("contactanos")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* ========================================================
          HEADER (Fijo en la parte superior)
      ========================================================= */}
      <header className="font-body fixed inset-x-0 top-0 z-[100] w-full">
        {/* TOP BAR */}
        <motion.div
          initial={false}
          animate={{
            height: scrolled ? 0 : 36,
            opacity: scrolled ? 0 : 1,
          }}
          transition={{
            duration: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="font-body w-full overflow-hidden bg-[#23B3A6] text-white"
        >
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-[10px] font-medium sm:px-6 lg:px-8">
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => changeCurrency(currency === "USD" ? "VES" : "USD")}
                title={bcv.rate ? `Tasa BCV: ${bcv.rate}` : "Tasa BCV no disponible"}
                className="flex items-center gap-1.5 rounded-full px-2 py-1 transition-opacity hover:bg-white/10"
              >
                <span>{currency}</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              <span className="hidden h-3 w-px bg-white/20 sm:block" />
              <span className="hidden tracking-wide text-white/80 sm:block">
                Delivery todos los días · 5:00 PM — 10:00 PM
              </span>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/584147654321"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 transition-colors hover:text-[#F8DF4A]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Escríbenos</span>
              </a>

              <span className="hidden h-3 w-px bg-white/20 sm:block" />

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="flex items-center gap-1.5 font-semibold transition-colors hover:text-[#F8DF4A]"
              >
                <User className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Mi cuenta</span>
              </button>

            </div>
          </div>
        </motion.div>

        {/* MAIN NAVBAR */}
        <nav
          className={`font-body w-full transition-all duration-300 ${
            scrolled
              ? "bg-white/95 py-3 shadow-[0_6px_22px_rgba(53,16,47,.10)] backdrop-blur-md"
              : "bg-gradient-to-b from-black/55 to-transparent py-5"
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* IZQUIERDA: BOTÓN HAMBURGUESA Y LOGO */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className={`flex h-10 w-10 items-center justify-center rounded-full transition md:hidden ${scrolled ? "text-[#35102F] hover:bg-[#35102F]/5" : "text-[#f4efe6] hover:bg-white/10"}`}
                aria-label="Abrir menú"
              >
                <Menu className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={goHome}
                className="group flex items-center gap-2.5 text-left"
              >
                <div className="flex items-center gap-2">
                  <span className={`font-heading text-2xl font-extrabold uppercase tracking-[.08em] md:text-3xl ${scrolled ? "text-[#35102F]" : "text-white"}`}>
                    Dulce
                  </span>
                  <span className={`font-body hidden border-l pl-2 text-[10px] uppercase tracking-[.22em] sm:inline-block ${scrolled ? "border-[#35102F]/20 text-[#625B60]" : "border-white/30 text-white/80"}`}>
                    Inspiración
                  </span>
                </div>
              </button>
            </div>

            {/* NAVEGACIÓN DESKTOP */}
            <div className={`font-body hidden items-center gap-7 md:flex ${scrolled ? "text-[#35102F]" : "text-white"}`}>
              <button
                type="button"
                onClick={goHome}
                className={`group relative py-2 text-[13px] font-semibold transition-colors duration-200 ${
                  isActive("/")
                    ? scrolled ? "text-[#861A4B]" : "text-white"
                    : scrolled ? "text-[#35102F] hover:text-[#861A4B]" : "text-white/90 hover:text-white"
                }`}
              >
                Inicio
                <span className={`absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-200 ${isActive("/") ? "w-full" : "w-0 group-hover:w-full"} ${scrolled ? "bg-[#861A4B]" : "bg-white"}`} />
              </button>

              <button
                type="button"
                onClick={goNosotros}
                className={`group relative py-2 text-[13px] font-semibold transition-colors duration-200 ${
                  isActive("/Nosotros")
                    ? scrolled ? "text-[#861A4B]" : "text-white"
                    : scrolled ? "text-[#35102F] hover:text-[#861A4B]" : "text-white/90 hover:text-white"
                }`}
              >
                Nosotros
                <span className={`absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-200 ${isActive("/Nosotros") ? "w-full" : "w-0 group-hover:w-full"} ${scrolled ? "bg-[#861A4B]" : "bg-white"}`} />
              </button>

              <button
                type="button"
                onClick={goCatalog}
                className={`group relative py-2 text-[13px] font-semibold transition-colors duration-200 ${isActive("/catalogo") ? scrolled ? "text-[#861A4B]" : "text-white" : scrolled ? "text-[#35102F] hover:text-[#861A4B]" : "text-white/90 hover:text-white"}`}
              >
                Postres
                <span className={`absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-200 ${isActive("/catalogo") ? "w-full" : "w-0 group-hover:w-full"} ${scrolled ? "bg-[#861A4B]" : "bg-white"}`} />
              </button>

              <button
                type="button"
                onClick={goContact}
                className={`group relative py-2 text-[13px] font-semibold transition-colors duration-200 ${isActive("/Contacto") ? scrolled ? "text-[#861A4B]" : "text-white" : scrolled ? "text-[#35102F] hover:text-[#861A4B]" : "text-white/90 hover:text-white"}`}
              >
                Contacto
                <span className={`absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-200 ${isActive("/Contacto") ? "w-full" : "w-0 group-hover:w-full"} ${scrolled ? "bg-[#861A4B]" : "bg-white"}`} />
              </button>
            </div>

            {/* ACCIONES DESKTOP */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                className={`hidden h-10 w-10 items-center justify-center rounded-full transition sm:flex ${scrolled ? "text-[#35102F] hover:bg-[#35102F]/5" : "text-white hover:bg-white/10"}`}
                aria-label="Favoritos"
              >
                <Heart className="h-[18px] w-[18px]" />
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                className={`relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-200 ${scrolled ? "bg-[#35102F] text-white hover:bg-[#861A4B]" : "bg-white text-[#35102F] hover:bg-[#F8DF4A]"}`}
                aria-label="Abrir carrito"
              >
                <ShoppingCart className="h-[18px] w-[18px]" />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-[#E63B8B] px-1 text-[9px] font-bold text-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              <button
                type="button"
                onClick={() => navigate(hasToken ? "/dashboard" : "/login")}
                className={`ml-1 hidden h-10 w-10 items-center justify-center rounded-full transition-all sm:flex ${
                  scrolled
                    ? "border border-[#35102F]/15 text-[#35102F] hover:border-[#861A4B] hover:text-[#861A4B]"
                    : "border border-white/35 text-white hover:bg-white hover:text-[#35102F]"
                }`}
                title={hasToken ? "Abrir panel del dueño" : "Acceso del dueño"}
                aria-label={hasToken ? "Abrir panel del dueño" : "Acceso del dueño"}
              >
                <LayoutDashboard className="h-[17px] w-[17px]" />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* ========================================================
          DRAWER MÓVIL (Con z-[200] para sobreponerse totalmente)
      ========================================================= */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* FONDO OSCURO (BACKDROP) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[190] bg-[#40291F]/50 backdrop-blur-md md:hidden"
            />

            {/* PANEL LATERAL DERECHO O IZQUIERDO LIMPIO */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-body fixed left-0 top-0 z-[200] flex h-full w-[88%] max-w-sm flex-col bg-[#5C1056] shadow-[20px_0_60px_rgba(53,16,47,.38)] md:hidden"
            >
              {/* CABECERA DEL PANEL */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#5C1056] px-5 py-5">
                <button type="button" onClick={goHome} className="text-left">
                  <p className="font-heading text-xl font-bold uppercase tracking-[.08em] text-white">
                    Dulce <span className="text-[#F8DF4A]">Inspiración</span>
                  </p>
                  <p className="mt-1 font-body text-[9px] font-bold uppercase tracking-[0.18em] text-[#E3BBEA]">
                    Postres hechos con cariño
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
                  aria-label="Cerrar menú"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* CONTENIDO Y ENLACES DEL MENÚ */}
              <div className="flex-1 overflow-y-auto px-5 py-8">
                <p className="mb-4 font-body text-[9px] font-bold uppercase tracking-[0.2em] text-[#F8DF4A]">
                  Explora
                </p>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={goHome}
                    className="flex w-full items-center justify-between rounded-lg px-4 py-3.5 text-left text-base font-semibold text-white/85 transition hover:bg-[#E63B8B] hover:text-white"
                  >
                    Inicio
                    <span>→</span>
                  </button>

                  <button
                    type="button"
                    onClick={goNosotros}
                    className="flex w-full items-center justify-between rounded-lg px-4 py-3.5 text-left text-base font-semibold text-white/85 transition hover:bg-[#E63B8B] hover:text-white"
                  >
                    Nosotros
                    <span>→</span>
                  </button>

                  <button
                    type="button"
                    onClick={goCatalog}
                    className="flex w-full items-center justify-between rounded-lg px-4 py-3.5 text-left text-base font-semibold text-white/85 transition hover:bg-[#E63B8B] hover:text-white"
                  >
                    Postres
                    <span>→</span>
                  </button>

                  <button
                    type="button"
                    onClick={goContact}
                    className="flex w-full items-center justify-between rounded-lg px-4 py-3.5 text-left text-base font-semibold text-white/85 transition hover:bg-[#E63B8B] hover:text-white"
                  >
                    Contacto
                    <span>→</span>
                  </button>
                </div>

                {/* BANNER CTA */}
                <div className="mt-6 w-full overflow-hidden rounded-2xl bg-[#3A082F] p-4 text-white ring-1 ring-[#E8C372]/30 sm:p-5">
                  <p className="font-body text-[9px] font-bold uppercase tracking-[0.18em] text-white/70">
                    Hoy hay antojo
                  </p>
                  <p className="mt-2 max-w-[16rem] font-serif text-[clamp(1.35rem,7vw,1.75rem)] leading-tight">
                    Algo rico
                    <br />
                    está esperando.
                  </p>
                  <button
                    type="button"
                    onClick={goCatalog}
                    className="mt-4 w-full rounded-xl bg-[#F8DF4A] px-4 py-3 font-body text-xs font-bold text-[#35102F] sm:w-auto"
                  >
                    Ver postres →
                  </button>
                </div>

                {/* BOTÓN MI CUENTA */}
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    navigate(hasToken ? "/dashboard" : "/login");
                  }}
                  className="mt-5 flex w-full items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-3 py-3.5 text-left sm:px-4"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCE1EB] text-[#EA0E7A]">
                    <LayoutDashboard className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-body text-xs font-bold text-white">
                      Acceso del dueño
                    </span>
                    <span className="mt-0.5 block truncate font-body text-[10px] text-white/65">
                      {hasToken ? "Abrir panel" : "Iniciar sesión"}
                    </span>
                  </span>
                </button>
              </div>

              {/* PIE DEL PANEL */}
              <div className="border-t border-white/10 px-5 py-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-body text-xs font-bold text-white">
                      ¿Tienes un antojo?
                    </p>
                    <a
                      href="https://wa.me/584147654321"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex font-body text-xs font-semibold text-[#16AFA4]"
                    >
                      Escríbenos por WhatsApp
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href="https://wa.me/584147654321"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DDF4F1] text-[#16AFA4]"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}