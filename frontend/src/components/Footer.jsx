import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const navigation = [
  { label: "Inicio", to: "/" },
  { label: "Nosotros", to: "/Nosotros" },
  { label: "Nuestros postres", to: "/catalogo" },
  { label: "Contacto", to: "/Contacto" },
];

export default function FooterPasteleria() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#5C1056]/10 bg-[#2A0827] text-[#FFF9F6]" aria-label="Pie de pagina de Dulce Inspiracion">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-16">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-4" aria-label="Dulce Inspiracion, ir al inicio">
              <img
                src="/logo.jpeg"
                alt="Logo Dulce Inspiracion"
                className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-1 ring-white/15"
                loading="lazy"
              />
              <div>
                <p className="font-serif text-2xl font-bold text-[#FFF9F6]">Dulce Inspiracion</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[#F8DF4A]">
                  Pasteleria artesanal
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/65">
              Postres caseros preparados con ingredientes seleccionados, cuidado en cada detalle y el sabor de compartir.
            </p>

            <div className="mt-6 flex flex-col gap-3 text-xs text-white/70">
              <p className="flex items-center gap-2.5">
                <MapPin size={15} className="text-[#F8DF4A]" aria-hidden="true" />
                Miranda, Venezuela
              </p>
              <p className="flex items-center gap-2.5">
                <Clock3 size={15} className="text-[#F8DF4A]" aria-hidden="true" />
                Pedidos con previa coordinacion
              </p>
            </div>
          </div>

          <nav aria-label="Navegacion del pie de pagina" className="lg:col-span-3 lg:pl-6">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F8DF4A]">Explorar</h2>
            <ul className="mt-5 space-y-1">
              {navigation.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="group flex min-h-10 items-center justify-between border-b border-white/10 text-sm text-white/75 transition hover:border-[#F8DF4A]/50 hover:text-[#F8DF4A]"
                  >
                    {label}
                    <ArrowUpRight size={15} className="opacity-50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F8DF4A]">Pedidos</p>
            <h2 className="mt-4 max-w-sm font-serif text-3xl leading-tight text-white">
              Hagamos tu proximo momento mas dulce.
            </h2>

            <a
              href="https://wa.me/584147654321"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-between rounded-full bg-[#23A889] px-5 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#2CB99A]"
            >
              <span>
                <span className="block text-[9px] uppercase tracking-[0.18em] text-white/75">Escribenos por</span>
                <span className="mt-1 block text-base">WhatsApp</span>
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15">
                <ArrowUpRight size={18} />
              </span>
            </a>

            <a
              href="mailto:info@dulceinspiracion.com"
              className="mt-5 block text-sm text-white/70 underline decoration-white/20 underline-offset-4 transition hover:text-[#F8DF4A]"
            >
              info@dulceinspiracion.com
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[11px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Dulce Inspiracion. Todos los derechos reservados.</p>
          <p className="uppercase tracking-[0.16em] text-[#F8DF4A]/80">Hecho con cariño en Venezuela</p>
        </div>
      </div>
    </footer>
  );
}
