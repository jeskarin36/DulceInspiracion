import { motion } from "framer-motion";

export default function MarqueeStrip() {
  const items = [
    "QUESILLO",
    "TORTAS",
    "FRESAS CON CREMA",
    "TRES LECHES",
    "BROWNIES",
    "POSTRES ARTESANALES",
  ];

  return (
    <div className="relative w-full overflow-hidden bg-[#E8C372] py-4 shadow-inner">
      {/* Contenedor del marquee animado */}
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex min-w-full shrink-0 items-center justify-around gap-8"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {items.map((item, index) => (
            <div key={`item-1-${index}`} className="flex items-center gap-8">
              <span className="font-heading text-sm md:text-base font-extrabold uppercase tracking-widest text-[#1d1503]">
                {item}
              </span>
           <span className="h-2 w-2 rounded-full bg-[#1d1503]" />
              <span className="h-2 w-2 rounded-full bg-[#E8C372]/80" />
            </div>
          ))}
        </motion.div>

        {/* Duplicamos la tira para que el bucle sea totalmente fluido e infinito */}
        <motion.div
          className="flex min-w-full shrink-0 items-center justify-around gap-8"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {items.map((item, index) => (
            <div key={`item-2-${index}`} className="flex items-center gap-8">
              <span className="font-heading text-sm md:text-base font-extrabold uppercase tracking-widest text-[#1d1503]">
             {item}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#1d030d]" />
              <span className="h-2 w-2 rounded-full bg-[#E8C372]/80" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}