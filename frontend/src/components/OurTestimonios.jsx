
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "María G.",
    initials: "MG",
    text: "El quesillo estaba brutal. Cremoso, suavecito y con ese caramelo que me encanta. Se nota que está hecho en casa.",
    product: "Quesillo casero",
    date: "Hace 2 semanas",
    category: "UN CLÁSICO DE CASA",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=85",
  },
  {
    id: 2,
    name: "Andrea F.",
    initials: "AF",
    text: "La torta llegó perfecta y estaba demasiado rica. Pedí una para compartir y terminé guardando mi pedacito para mí.",
    product: "Torta tres leches",
    date: "Hace 1 semana",
    category: "PARA COMPARTIR",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=85",
  },
  {
    id: 3,
    name: "Carlos R.",
    initials: "CR",
    text: "Precios justos y sabores que recuerdan a la abuela. Todo llegó fresco y bien preparado. Volveré a pedir.",
    product: "Dulces caseros",
    date: "Hace 3 semanas",
    category: "SABOR TRADICIONAL",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=300&q=85",
  },
  {
    id: 4,
    name: "Valentina M.",
    initials: "VM",
    text: "La gelatina mosaico fue un éxito en el cumpleaños. Bonita, fresca y cero empalagosa. Súper recomendada.",
    product: "Gelatina mosaico",
    date: "Hace 4 días",
    category: "MOMENTOS ESPECIALES",
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=300&q=85",
  },
  {
    id: 5,
    name: "José A.",
    initials: "JA",
    text: "Todo súper fácil para pedir y coordinar el delivery. Y el sabor, uff. Se siente que lo hacen con cariño.",
    product: "Torta de chocolate",
    date: "Hace 1 mes",
    category: "HECHO CON CARIÑO",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&q=85",
  },
];

const COLORS = {
  yellow: "#F6D94A",
  cream: "#FFF9F0",
  pink: "#F20B82",
  ink: "#401B35",
  muted: "#796C70",
};

function Stars({ size = 15 }) {
  return (
    <div className="flex items-center gap-1" aria-label="5 de 5 estrellas">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          fill={COLORS.pink}
          color={COLORS.pink}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ item, index, reducedMotion }) {
  return (
    <motion.article
      key={item.id}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="relative flex min-h-[350px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#401B35]/10 bg-[#401B35] p-6 text-white shadow-[0_24px_70px_rgba(64,27,53,0.18)] sm:p-9 lg:min-h-[420px] lg:p-11"
    >
      <div>
        <div className="mb-8 flex items-start justify-between">
          <Quote
            size={38}
            strokeWidth={1.2}
            className="fill-[#F6D94A] text-[#F6D94A]"
          />
          <span className="font-sans text-[10px] font-semibold tracking-[0.2em] text-white/60">
            0{item.id} / 05
          </span>
        </div>

        <p className="mb-4 font-sans text-[10px] font-bold tracking-[0.18em] text-[#F20B82]">
          {item.category}
        </p>

        <p className="max-w-xl font-serif text-[25px] leading-[1.35] tracking-[-0.035em] text-white sm:text-[30px] lg:text-[36px]">
          “{item.text}”
        </p>
      </div>

      <div className="mt-10 border-t border-white/15 pt-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F6D94A] font-serif text-sm text-[#401B35]">
              {item.initials}
            </div>

            <div className="min-w-0">
              <p className="truncate font-sans text-sm font-bold text-white">
                {item.name}
              </p>
              <p className="mt-1 text-xs text-white/65">{item.date}</p>
            </div>
          </div>

          <div className="hidden text-right sm:block">
            <Stars size={12} />
            <p className="mt-2 text-xs text-white/65">{item.product}</p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function MiniTestimonial({ item, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full items-center gap-4 rounded-2xl border border-[#401B35]/10 bg-white px-4 py-4 text-left shadow-[0_8px_30px_rgba(64,27,53,0.06)] transition-all hover:-translate-y-0.5 hover:border-[#F6D94A] hover:shadow-[0_12px_35px_rgba(64,27,53,0.10)]"
    >
      <img
        src={item.image}
        alt={item.product}
        loading="lazy"
        className="h-[68px] w-[68px] shrink-0 rounded-sm object-cover"
      />

      <div className="min-w-0 flex-1">
        <Stars size={11} />
        <p className="mt-2 line-clamp-2 font-serif text-lg leading-snug text-[#401B35]">
          {item.text}
        </p>
        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#796C70]">
          {item.name} · {item.product}
        </p>
      </div>

      <ArrowRight
        size={18}
        className="shrink-0 text-[#401B35] transition-transform group-hover:translate-x-1"
      />
    </button>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const current = testimonials[active];

  const go = (step) => {
    setActive((previous) =>
      (previous + step + testimonials.length) % testimonials.length
    );
  };

  return (
    <section
      id="opiniones"
      className="relative overflow-hidden"
      style={{
        backgroundColor: COLORS.cream,
        color: COLORS.ink,
      }}
    >

        {/* Cierre editorial */}
      <div className="overflow-hidden border-y border-[#401B35]/10 bg-[#F6D94A] py-4 text-[#401B35]">
        <div className="testimonial-marquee flex w-max items-center">
          {Array.from({ length: 8 }, (_, i) => (
            <span
              key={i}
              aria-hidden={i > 3}
              className="flex items-center gap-5 px-5 font-serif text-xl italic sm:px-8 sm:text-2xl"
            >
              Hecho en casa
              <span className="text-[#401B35]">✳</span>
              Compartido con amor
              <span className="text-[#F20B82]">♥</span>
            </span>
          ))}
        </div>
      </div>
      {/* Encabezado editorial */}
      <div className="mx-auto max-w-[1400px] px-5 pb-12 pt-20 sm:px-8 sm:pb-16 sm:pt-28 lg:px-16 lg:pt-32">
        <div className="">
          <div>
          

            <motion.h2
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-serif text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.075em]"
            >
              No lo decimos <span className="italic">nosotros.</span>
             <br></br>
              Lo dicen ellos.
            </motion.h2>
          </div>

          <div className="flex flex-col gap-5 lg:items-end lg:pb-2">
         

            <div className="flex items-center gap-4">
              <span className="font-serif text-5xl tracking-[-0.06em]">
                5.0
              </span>
              <div>
                <Stars size={15} />
                <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#401B35]/65">
                  Una dulce experiencia
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonios */}
      <div className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-8 sm:pb-28 lg:px-16 lg:pb-32">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <TestimonialCard
                key={current.id}
                item={current}
                index={active}
                reducedMotion={reducedMotion}
              />
            </AnimatePresence>

            <div className="mt-7 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Ver testimonio ${index + 1}`}
                    aria-current={active === index ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active === index
                        ? "w-10 bg-[#401B35]"
                        : "w-4 bg-[#401B35]/25 hover:bg-[#401B35]/60"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Testimonio anterior"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#401B35]/30 transition-colors hover:bg-[#401B35] hover:text-[#FFF9F0]"
                >
                  <ArrowLeft size={19} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Siguiente testimonio"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#401B35] text-[#FFF9F0] transition-colors hover:bg-[#F20B82]"
                >
                  <ArrowRight size={19} />
                </button>
              </div>
            </div>
          </div>

          <aside className="flex flex-col justify-center gap-3 lg:pl-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em]">
                MÁS OPINIONES
              </p>
              <span className="text-xs text-[#401B35]/60">
                Desliza y descubre
              </span>
            </div>

            {testimonials
              .filter((_, index) => index !== active)
              .slice(0, 3)
              .map((item) => (
                <MiniTestimonial
                  key={item.id}
                  item={item}
                  onClick={() =>
                    setActive(testimonials.findIndex((t) => t.id === item.id))
                  }
                />
              ))}

            <div className="mt-8 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F20B82]" />
              <p className="text-xs leading-relaxed text-[#401B35]/70">
                Cada pedido se prepara con cariño, de nuestra cocina a tu mesa.
              </p>
            </div>
          </aside>
        </div>
      </div>

    

      
    </section>
  );
}
