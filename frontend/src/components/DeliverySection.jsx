import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Cloud, Bike } from "lucide-react";

const deliveryItems = [
  { emoji: "🛵", title: "Tandas Frescas", desc: "Empacado con cariño" },
  { emoji: "🍰", title: "Dulces Artesanales", desc: "Directo a tu mesa" },
  { emoji: "🚗", title: "Envíos Rápidos", desc: "San José · Barlovento" },
  { emoji: "✨", title: "Receta Casera", desc: "100% Sin Conservantes" },
];

// Moto SVG reutilizable
function DeliveryScooter({ className = "" }) {
  return (
    <svg
      viewBox="0 0 340 220"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      aria-label="Moto rosa de delivery de postres"
      role="img"
    >
      <defs>
        <linearGradient id="scooterBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF78B2" />
          <stop offset="100%" stopColor="#E63B8B" />
        </linearGradient>
        <linearGradient id="creamBody" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="100%" stopColor="#E8D9C5" />
        </linearGradient>
      </defs>

      {/* Sombra */}
      <ellipse cx="172" cy="195" rx="133" ry="11" fill="#3E2921" opacity=".15" />

      {/* Ruedas */}
      <g>
        {[85, 267].map((x) => (
          <g key={x}>
            <circle cx={x} cy="171" r="32" fill="#29242C" />
            <circle cx={x} cy="171" r="23" fill="#F8F1E5" />
            <circle cx={x} cy="171" r="17" fill="#B6AAA0" />
            <circle cx={x} cy="171" r="7" fill="#E63B8B" />
          </g>
        ))}
      </g>

      {/* Guardabarros trasero */}
      <path
        d="M53 160 Q55 121 87 124 Q119 124 122 158 L110 164 Q104 137 86 137 Q66 137 64 164Z"
        fill="url(#creamBody)"
        stroke="#D7C3AD"
        strokeWidth="2"
      />

      {/* Chasis */}
      <path
        d="M87 163 L126 163 L161 128 L220 131 L267 164"
        stroke="#E63B8B"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M126 163 L153 174 L208 174"
        stroke="#FFFDF8"
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Asiento */}
      <path
        d="M143 108 Q142 94 157 94 L207 94 Q220 95 222 108 L216 117 L154 117 Q143 117 143 108Z"
        fill="#493046"
      />
      <path
        d="M156 98 L207 98"
        stroke="#77516B"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Carrocería */}
      <path
        d="M218 111 Q247 113 257 132 L274 160 Q278 169 265 172 L224 172 Q207 170 204 154 L196 132 Q196 122 207 116Z"
        fill="url(#scooterBody)"
        stroke="#C72A73"
        strokeWidth="2"
      />
      <path
        d="M218 135 Q239 133 253 154 L257 161 L230 162 Q220 158 218 135Z"
        fill="url(#creamBody)"
      />
      <path
        d="M221 118 Q236 118 246 129"
        stroke="#FFB4D4"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Faro */}
      <path
        d="M247 113 Q258 108 265 118 L270 131 Q261 137 253 130Z"
        fill="#FFF5CF"
        stroke="#E63B8B"
        strokeWidth="3"
      />
      <path
        d="M255 120 L263 124"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Manillar y espejo */}
      <path
        d="M229 105 L217 82 L202 80"
        stroke="#493046"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M197 77 Q194 66 204 65 Q216 65 215 78Z"
        fill="#493046"
      />
      <path
        d="M203 72 L210 72"
        stroke="#A5DCD4"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Caja de delivery */}
      <g>
        <path
          d="M35 66 Q35 59 43 59 L105 59 Q113 59 113 67 L113 124 Q113 132 105 132 L43 132 Q35 132 35 124Z"
          fill="#C92B76"
        />
        <path
          d="M35 67 Q35 59 43 59 L105 59 Q113 59 113 67 L113 77 L35 77Z"
          fill="url(#scooterBody)"
        />
        <path d="M42 83 L106 83 L106 122 L42 122Z" fill="#FF5A9D" />
        <path
          d="M70 95 C61 83 48 97 70 111 C92 97 79 83 70 95Z"
          fill="#FFFDF8"
        />
        <path
          d="M46 64 L102 64"
          stroke="#FFB4D4"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M48 116 L100 116"
          stroke="#D82C79"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Torso */}
      <path
        d="M150 67 Q158 55 176 59 L194 74 L214 94 L205 105 L183 91 L172 111 L147 105 L151 86Z"
        fill="#FFF0DE"
      />
      <path
        d="M150 68 Q162 59 176 64 L185 77 L168 92 L149 85Z"
        fill="#E8D9C5"
      />

      {/* Brazo */}
      <path
        d="M185 73 Q199 81 211 90 L226 91 Q232 94 229 99 Q225 103 217 99 L198 96 L178 83Z"
        fill="#F2B995"
      />
      <path
        d="M224 90 L231 91"
        stroke="#493046"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Piernas */}
      <path
        d="M162 102 L185 109 L185 135 L218 157 Q224 164 217 168 L200 168 L166 146 L149 126Z"
        fill="#367E91"
      />
      <path
        d="M183 133 L211 155"
        stroke="#286273"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M199 163 L219 163 Q226 165 222 171 L195 172 Q190 169 199 163Z"
        fill="#FFFDF8"
      />

      {/* Casco */}
      <path
        d="M139 51 Q139 24 164 23 Q188 23 194 48 L185 57 L151 59Z"
        fill="#FF4C96"
      />
      <path
        d="M142 47 Q145 28 164 27 Q182 27 188 46Z"
        fill="#FF85B8"
      />
      <path
        d="M164 34 C158 26 150 37 164 46 C178 37 170 26 164 34Z"
        fill="#FFFDF8"
      />
      <path
        d="M151 57 L184 57 Q187 63 179 65 L153 64Z"
        fill="#493046"
      />

      {/* Pelo */}
      <path
        d="M142 51 Q130 52 128 67 Q126 80 142 87 L151 70 L151 58Z"
        fill="#493046"
      />
      <path
        d="M134 72 Q124 82 133 92 L147 99 L149 85Z"
        fill="#493046"
      />

      {/* Rostro */}
      <path
        d="M178 52 Q189 48 191 58 L189 68 Q186 77 176 74 L170 65Z"
        fill="#F2B995"
      />
      <path
        d="M185 59 L193 62 L188 65"
        fill="#F2B995"
        stroke="#D28C71"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="183" cy="58" r="1.8" fill="#493046" />
      <path
        d="M180 68 Q184 72 188 68"
        stroke="#C65D66"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Movimiento */}
      <path
        d="M8 105 L23 105 M13 118 L28 118 M7 131 L20 131"
        stroke="#E63B8B"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".7"
      />
      <path
        d="M288 143 L305 143 M294 155 L316 155"
        stroke="#08766F"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".6"
      />
    </svg>
  );
}

export default function DeliverySection() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["#E8C372", "#23B3A6", "#5C1056"]
  );

  const xCloudsFast = useTransform(
    scrollYProgress,
    [0, 1],
    ["-30%", "40%"]
  );

  const xCloudsSlow = useTransform(
    scrollYProgress,
    [0, 1],
    ["20%", "-25%"]
  );

  const xBikeLeft = useTransform(
    scrollYProgress,
    [0.05, 0.95],
    ["-15%", "12%"]
  );

  const xBikeCenter = useTransform(
    scrollYProgress,
    [0.05, 0.95],
    ["-5%", "5%"]
  );

  const xBikeRight = useTransform(
    scrollYProgress,
    [0.05, 0.95],
    ["5%", "-12%"]
  );

  return (
    <>
      <motion.section
        ref={containerRef}
        style={{ backgroundColor }}
        className="relative flex min-h-[750px] flex-col justify-between overflow-hidden py-24 transition-colors duration-500 sm:py-32"
      >
        {/* Nubes: capa rápida */}
        <motion.div
          style={{ x: xCloudsFast }}
          className="pointer-events-none absolute left-[-20%] right-[-20%] top-4 z-0 flex items-center justify-between opacity-30"
        >
          <Cloud size={110} className="fill-white text-white" />
          <Cloud size={70} className="mt-10 fill-white text-white" />
          <Cloud size={150} className="fill-white text-white" />
          <Cloud size={85} className="mt-6 fill-white text-white" />
          <Cloud size={130} className="fill-white text-white" />
        </motion.div>

        {/* Nubes: capa lenta */}
        <motion.div
          style={{ x: xCloudsSlow }}
          className="pointer-events-none absolute left-[-10%] right-[-10%] top-20 z-0 flex items-center justify-around opacity-45"
        >
          <Cloud size={90} className="fill-white/80 text-white" />
          <Cloud size={160} className="fill-white/80 text-white" />
          <Cloud size={60} className="fill-white/80 text-white" />
          <Cloud size={120} className="fill-white/80 text-white" />
        </motion.div>

        {/* Contenido principal */}
        <div className="relative z-10  mx-auto my-auto max-w-4xl px-6 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-5 py-2 text-white backdrop-blur-md">
            <Bike size={18} />
            <span className="font-body text-xs font-extrabold uppercase tracking-widest">
              Llegamos hasta tu puerta
            </span>
          </div>

          <h2 className="mx-auto max-w-5xl text-balance text-4xl font-extrabold uppercase leading-[1.02] tracking-[-0.025em] text-white drop-shadow-sm sm:text-6xl lg:text-7xl">
            <span className="block pb-[0.12em]">LLEVAMOS TUS POSTRES</span>
            <span className="block text-[#FFFDF8]">POR DELIVERY.</span>
          </h2>

       <div className="mt-6 flex justify-center">
  <p className="max-w-2xl text-center text-base font-normal leading-[1.75] text-white/90 sm:text-lg">
    ¿Un antojo a mitad de la tarde? Haz tu pedido directamente por
    WhatsApp y te enviamos tus tortas y dulces recién hechos en San
    José y zonas cercanas.
  </p>
</div>

          <div className="mt-8 flex justify-center">
            <a
              href="https://wa.me/tu_numero_aqui"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border-0 bg-[#F8DF4A] px-8 py-4 text-sm font-extrabold text-[#35102F] shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-[#FFFDF8] sm:text-base"
            >
              <span>PEDIR AHORA</span>
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* TRES MOTOS */}
        <div className="relative z-20  w-full">
          <div className="relative h-36 w-full overflow-hidden sm:h-48 lg:h-56">

            {/* Moto izquierda */}
          <motion.div
  style={{ x: xBikeLeft }}
  className="absolute bottom-0 left-[3%] w-24 sm:left-[7%] sm:w-36 lg:left-[10%] lg:w-44"
>
  <motion.div
    animate={{ y: [0, -3, 0, -2, 0] }}
    transition={{
      duration: 0.8,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    <DeliveryScooter className="h-auto w-full" />
  </motion.div>
</motion.div>
            {/* Moto central: más grande y destacada */}
            <motion.div
              style={{ x: xBikeCenter }}
              className="absolute bottom-0 left-1/2 z-10 w-32 -translate-x-1/2 sm:w-44 lg:w-56"
            >
              <motion.div
                animate={{ y: [0, -5, 0, -3, 0] }}
                transition={{
                  duration: 0.65,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <DeliveryScooter className="h-auto w-full" />
              </motion.div>
            </motion.div>

            {/* Moto derecha */}
            <motion.div
              style={{ x: xBikeRight }}
              className="absolute bottom-0 right-[3%] w-24 sm:right-[7%] sm:w-36 lg:right-[10%] lg:w-44"
            >
              <motion.div
                animate={{ y: [0, -4, 0, -2, 0] }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <DeliveryScooter className="h-auto w-full" />
              </motion.div>
            </motion.div>
          </div>

          {/* Camino */}
          <div className="border-b-4 border-dashed border-white/50" />
        </div>

     
      </motion.section>
    </>
  );
}