import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Utensils, Heart, Leaf, FlaskConical, HandHeart, Sparkles } from "lucide-react";

// Imágenes para la Bento Grid animada
const columnUpImages = [
  "Gemini_Generated_Image_scgku9scgku9scgk.jfif",
  "Gemini_Generated_Image_itbh4jitbh4jitbh.jfif",
  "Gemini_Generated_Image_mnggfjmnggfjmngg.jfif",
];

const columnDownImages = [
  "Gemini_Generated_Image_sp8tpksp8tpksp8t.jfif",
  "Gemini_Generated_Image_cwk6vvcwk6vvcwk6.jfif",
  "Gemini_Generated_Image_7isgge7isgge7isg.jfif",
];

const miniBadges = [
  { icon: Leaf, label: "100%\nNatural" },
  { icon: FlaskConical, label: "Cero\nQuímicos" },
  { icon: HandHeart, label: "Hecho\na mano" },
  { icon: Sparkles, label: "Con\ncariño" },
];

export default function AboutPreview() {
  const navigate = useNavigate();

  return (
    <>
      {/* Agregamos overflow-visible en la sección para permitir desbordamiento total */}
      <section className="bg-[#FFFDF8] py-20 lg:py-0 px-6 lg:px-16 text-[#5C1056] overflow-visible">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* =====================================================
              COLUMNA IZQUIERDA: BENTO GRID CON DESBORDE LIBRE
          ====================================================== */}
          <div className="lg:col-span-6 relative overflow-visible">
            
            {/* Contenedor sin overflow-hidden para que las imágenes salgan de los bordes desde el inicio */}
            <div className="grid grid-cols-2 gap-4 h-[600px] lg:h-[600px] overflow-hidden relative">
              
              {/* Columna 1: Animación hacia arriba */}
              <motion.div
                className="flex flex-col gap-4 overflow-visible"
                animate={{ y: ["0%", "-50%"] }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {[...columnUpImages, ...columnUpImages].map((img, index) => (
                  <div key={`up-${index}`} className="h-[250px] w-full shrink-0 rounded-[2rem] overflow-hidden shadow-lg">
                    <img
                      src={img}
                      alt="Postre artesanal"
                      className="w-full h-full object-cover scale-105"
                    />
                  </div>
                ))}
              </motion.div>

              {/* Columna 2: Animación hacia abajo */}
              <motion.div
                className="flex flex-col gap-4 overflow-visible"
                animate={{ y: ["-50%", "0%"] }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {[...columnDownImages, ...columnDownImages].map((img, index) => (
                  <div key={`down-${index}`} className="h-[250px] w-full shrink-0 rounded-[2rem] overflow-hidden shadow-lg">
                    <img
                      src={img}
                      alt="Ingredientes naturales"
                      className="w-full h-full object-cover scale-105"
                    />
                  </div>
                ))}
              </motion.div>

            </div>
          </div>

          {/* =====================================================
              COLUMNA DERECHA: TÍTULO CON ESTILO STROKE + SÓLIDO
          ====================================================== */}
          <div className="lg:col-span-6 flex flex-col justify-start  pt-4 lg:pt-8 lg:pl-6">
  <h2 className="font-heading text-4xl sm:text-5xl lg:text-[3.25rem] font-[800] tracking-[0.005em] uppercase leading-[1.12]">
    <span
      className="block"
      style={{ WebkitTextStroke: "2px #5C1056" }}
    >
      De la cocina de mi mamá a tu mesa
    </span>
  </h2>

  {/* Punto medio: respira del título, sin dejar el hueco enorme */}
  <p className="font-body !mt-4  lg:mt-8 max-w-lg text-sm font-medium leading-[1.82] tracking-[0.015em] text-[#5C1056]/80 sm:text-[15px]">
    Soy Jeskarin, y detrás de cada torta, quesillo y dulce estoy yo:
    preparando, horneando, empacando y buscando que ese primer bocado te
    saque una sonrisa, con un{" "}
    <span className="italic font-bold text-[#E63B8B]">
      toque especial
    </span>
    .
    </p>
            
            {/* Fila 1: sellos principales */}
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
              <div className="flex items-center gap-2.5">
                <span className="font-heading text-[2rem] font-[800] leading-none border-y-[3px] border-[#5C1056] px-1 py-0.5">
                  NO
                </span>
                <span className="font-body text-[10px] font-extrabold uppercase tracking-[0.14em] leading-[1.5]">
                  Conservantes
                  <br />
                  Saborizantes
                  <br />
                  Químicos
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full border-[2.5px] border-[#5C1056] flex items-center justify-center">
                  <Utensils size={18} />
                </div>
                <span className="font-body italic font-bold text-[15px] leading-[1.35] tracking-[0.01em]">
                  Ingredientes
                  <br />
                  Frescos
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full border-[2.5px] border-[#5C1056] flex items-center justify-center text-[#E63B8B]">
                  <Heart size={18} fill="currentColor" />
                </div>
                <span className="font-body italic font-bold text-[15px] leading-[1.35] tracking-[0.01em]">
                  Receta
                  <br />
                  Casera
                </span>
              </div>
            </div>

            {/* Fila 2: mini sellos circulares con etiqueta */}
            <div className="mt-8 flex items-start gap-6">
              {miniBadges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5">
                  <span className="w-9 h-9 rounded-full border-2 border-[#5C1056] flex items-center justify-center">
                    <Icon size={15} />
                  </span>
                  <span className="font-body text-center text-[8px] font-extrabold uppercase leading-[1.35] tracking-[0.12em] whitespace-pre-line">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* BOTÓN ROSA REDONDEADO EXACTO */}
            <div className="mt-8">
              <button
                type="button"
                onClick={() => navigate("/catalogo")}
                className="font-heading bg-[#E63B8B] hover:bg-[#d42d7a] text-white font-[800] text-sm px-8 py-3.5 rounded-2xl shadow-md transition-all duration-300 hover:scale-105"
              >
                Ver catálogo
              </button>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}