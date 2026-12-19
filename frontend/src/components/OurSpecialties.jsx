import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

// ============================================================
// IMÁGENES DE TUS PRODUCTOS
// ============================================================
import torta from "../../public/Gemini_Generated_Image_9e8qtb9e8qtb9e8q.png";
import gelatina from "../../public/Gemini_Generated_Image_lim6r6lim6r6lim6.png";
import  quesillo from "../../public/Gemini_Generated_Image_ff9hj2ff9hj2ff9h.png";
import dulces from "../../public/Gemini_Generated_Image_1ux6qn1ux6qn1ux6.png";

// ============================================================
// DATOS DE LOS PRODUCTOS
// ============================================================
const products = [
  {
    id: "margarita",
    title: "Ginger Margarita",
    ingredients: "Ginger, Orange, Lime, Sea Salt",
    image: torta,
    filter: "tortas",
  },
  {
    id: "maitai",
    title: "Mai Tai",
    ingredients: "Pineapple, Orange, Lime, Cherry",
    image: quesillo,
    filter: "quesillos",
  },
  {
    id: "cherry",
    title: "Cherry Sling",
    ingredients: "Cherry, Lemon, Bitters, Bubbles",
    image: gelatina,
    filter: "gelatinas",
  },
  {
    id: "multipack",
    title: "4-Can Multipack",
    ingredients: "Ginger Margarita, Mai Tai, Cherry Sling, Citrus Spritz",
    image: dulces,
    filter: "dulces",
  },
];

export default function OurRange() {
  const navigate = useNavigate();

  const handleProductClick = (filter) => {
    navigate("/catalogo", {
      state: { categoria: filter },
    });
  };

  return (
    <section className="bg-[#60004b] py-16 px-6 sm:px-10 lg:px-16 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* ======================================================
            ENCABEZADO
        ======================================================= */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
           Los Más Vendidos
          </h2>

          <div className="flex items-center gap-2 text-[#fdf5cc] text-sm font-semibold tracking-wide">
            <span>Ver todos</span>
            <ArrowRight size={20} className="animate-pulse" />
          </div>
        </div>

        {/* ======================================================
            CARRUSEL MÓVIL / GRID DESKTOP
            - En Mobile: Scroll horizontal con snapping e hidde-scrollbar
            - En Desktop (lg): Grid de 4 columnas centradas
        ======================================================= */}
        <div className="flex lg:grid lg:grid-cols-4 gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scrollbar-none pb-8 -mx-6 px-6 lg:mx-0 lg:px-0">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => handleProductClick(product.filter)}
              className="group cursor-pointer flex-none w-[260px] sm:w-[290px] lg:w-auto snap-center flex flex-col items-center text-center"
            >
              {/* TARJETA CON BORDES REDONDEADOS (VERDE OSCURO) */}
              <div className="w-full aspect-[0.9] bg-[#4d0033] rounded-[2.5rem] p-6 flex items-center justify-center relative overflow-hidden transition-all duration-300 group-hover:bg-[#00433e] group-hover:shadow-2xl">
                <motion.img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-105"
                  whileHover={{ rotate: 2 }}
                />
              </div>

              {/* TÍTULO Y DESCRIPCIÓN */}
              <div className="mt-5 px-2">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#fdf5cc] leading-snug">
                  {product.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base font-medium text-[#f4a2b9] leading-tight max-w-[220px] mx-auto">
                  {product.ingredients}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}