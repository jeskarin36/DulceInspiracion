import { useState } from "react";
import { trackWhatsApp } from "../analytics";
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import MarqueeStrip from "../components/MarqueeStrip";

const WHATSAPP = "584147654321";
const EMAIL = "info@dulceinspiracion.com";

const contactItems = [
  { icon: MapPin, title: "Zona de atención", description: "Higuerote y San José de Barlovento, Miranda" },
  { icon: Clock3, title: "Horario", description: "Todos los días, de 8:00 a. m. a 6:00 p. m." },
  { icon: Phone, title: "Teléfono y WhatsApp", description: "+58 414-765-4321", href: "tel:+584147654321" },
  { icon: Mail, title: "Correo electrónico", description: EMAIL, href: `mailto:${EMAIL}` },
];

export default function ContactoView() {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    motivo: "Pedido personalizado",
    mensaje: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = [
      "Hola, Dulce Inspiración.",
      "",
      `Mi nombre es: ${formData.nombre.trim()}`,
      `Mi teléfono: ${formData.telefono.trim()}`,
      `Motivo: ${formData.motivo}`,
      "",
      "Mensaje:",
      formData.mensaje.trim(),
    ].join("\n");

    trackWhatsApp();
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen bg-[#FFF9F6] text-[#35102F]">
      <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#250B08] pb-16 pt-28 text-[#FFF9F6]">
        <img
          src="/Delicias Dulces sobre Mármol Vecino.png"
          alt="Dulce Inspiración"
          className="absolute inset-0 h-full w-full origin-left object-cover object-left lg:object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/10" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
          <div className="flex flex-col items-center justify-center text-center lg:col-span-8 lg:items-start lg:text-left">
            <div className="mb-10 flex items-center justify-center lg:justify-start">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#F8DF4A]">Dulce Inspiración · Contacto</span>
            </div>
            <h1 className="max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#FFF9F6] sm:text-6xl lg:text-7xl">
              Hagamos de tu momento
              <br />
              <span className="text-[#F4A2B9]">algo dulce.</span>
            </h1>
            <p className="mt-10 max-w-xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              Cuéntanos qué estás celebrando y te ayudaremos a elegir el postre perfecto.
            </p>
            <a
              href="#contacto"
              className="mt-12 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#F8DF4A] px-6 py-3 text-xs font-bold uppercase tracking-wide !text-[#35102F] transition hover:-translate-y-0.5 hover:bg-[#FFF9F6]"
            >
              <span className="!text-[#35102F]">Escríbenos</span>
              <ArrowUpRight size={16} aria-hidden="true" className="!text-[#35102F]" />
            </a>
          </div>
        </div>
      </section>

      <MarqueeStrip />

      <section id="contacto" className="scroll-mt-24 px-5 py-16 sm:px-10 sm:py-24 lg:px-16">
        <div className="mx-auto grid max-w-[1400px] items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          <aside className="relative overflow-hidden rounded-[28px] bg-[#5C1056] p-7 text-white shadow-[0_24px_60px_rgba(53,16,47,.18)] sm:p-9">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-44 w-44 rounded-full border-[30px] border-[#F8DF4A]/10" />
            <div className="relative">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F8DF4A]">Atención personal</p>
              <h2 className="mt-4 font-heading text-3xl font-bold leading-tight">Estamos aquí para ayudarte.</h2>
              <p className="mt-3 text-sm leading-7 text-white/70">Elige la forma que te resulte más cómoda para comunicarte con nosotros.</p>

              <div className="mt-8 divide-y divide-white/15">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <>
                      <h3 className="font-heading text-sm font-bold">{item.title}</h3>
                      <p className="mt-1 break-words text-sm leading-6 text-white/75">{item.description}</p>
                    </>
                  );
                  return (
                    <div key={item.title} className="flex gap-4 py-5 first:pt-0">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-[#F8DF4A]">
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        {item.href ? (
                          <a href={item.href} className="block underline decoration-white/25 underline-offset-4 hover:text-[#F8DF4A]">
                            {content}
                          </a>
                        ) : content}
                      </div>
                    </div>
                  );
                })}
              </div>

              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-0 bg-[#23B3A6] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#168f86]"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Escribir por WhatsApp
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </aside>

          <section className="rounded-[28px] border border-[#5C1056]/10 bg-white p-7 shadow-[0_20px_60px_rgba(53,16,47,.08)] sm:p-9 lg:p-11">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#F8EAF5] text-[#5C1056]">
              <Send size={20} aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-heading text-3xl font-bold text-[#35102F] sm:text-4xl">Envíanos un mensaje</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#51414D]">
              Completa el formulario y se abrirá WhatsApp con tu mensaje listo para enviar.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Nombre" htmlFor="contacto-nombre">
                  <input id="contacto-nombre" type="text" name="nombre" autoComplete="name" required value={formData.nombre} onChange={handleChange} placeholder="Tu nombre" />
                </Field>
                <Field label="Teléfono" htmlFor="contacto-telefono">
                  <input id="contacto-telefono" type="tel" name="telefono" autoComplete="tel" inputMode="tel" required value={formData.telefono} onChange={handleChange} placeholder="+58 412 123 4567" />
                </Field>
              </div>

              <Field label="Motivo de contacto" htmlFor="contacto-motivo">
                <select id="contacto-motivo" name="motivo" value={formData.motivo} onChange={handleChange}>
                  <option>Pedido personalizado</option>
                  <option>Consulta sobre entrega</option>
                  <option>Información de productos</option>
                  <option>Otra consulta</option>
                </select>
              </Field>

              <Field label="¿En qué podemos ayudarte?" htmlFor="contacto-mensaje">
                <textarea id="contacto-mensaje" name="mensaje" rows={5} required value={formData.mensaje} onChange={handleChange} placeholder="Cuéntanos qué postre tienes en mente, para cuándo lo necesitas o cuál es tu consulta." />
              </Field>

              <button type="submit" className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full border-0 bg-[#5C1056] px-6 py-4 text-sm font-bold text-white shadow-[0_12px_30px_rgba(92,16,86,.22)] transition hover:-translate-y-0.5 hover:bg-[#3B0937]">
                <MessageCircle size={18} aria-hidden="true" />
                Continuar por WhatsApp
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <p className="text-center text-xs leading-5 text-[#51414D]">WhatsApp se abrirá en una nueva pestaña para que revises y envíes el mensaje.</p>
            </form>
          </section>
        </div>
      </section>
    </main>
  );
}

function Field({ label, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-[#35102F]">{label}</label>
      <div className="contact-field [&_input]:w-full [&_input]:min-h-12 [&_input]:rounded-xl [&_input]:border [&_input]:border-[#5C1056]/15 [&_input]:bg-[#FFF9F6] [&_input]:px-4 [&_input]:outline-none [&_input]:focus:border-[#5C1056] [&_input]:focus:ring-4 [&_input]:focus:ring-[#5C1056]/10 [&_select]:w-full [&_select]:min-h-12 [&_select]:rounded-xl [&_select]:border [&_select]:border-[#5C1056]/15 [&_select]:bg-[#FFF9F6] [&_select]:px-4 [&_select]:outline-none [&_select]:focus:border-[#5C1056] [&_select]:focus:ring-4 [&_select]:focus:ring-[#5C1056]/10 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-xl [&_textarea]:border [&_textarea]:border-[#5C1056]/15 [&_textarea]:bg-[#FFF9F6] [&_textarea]:px-4 [&_textarea]:py-3 [&_textarea]:outline-none [&_textarea]:focus:border-[#5C1056] [&_textarea]:focus:ring-4 [&_textarea]:focus:ring-[#5C1056]/10">
        {children}
      </div>
    </div>
  );
}
