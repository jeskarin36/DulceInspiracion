import React, { useState, useEffect } from 'react';
import { ArrowRight, Volume2, Menu, X, Sparkles, Heart, ChevronDown } from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#120d0b] text-[#f4efe6] font-sans selection:bg-[#f4a2b9] selection:text-[#120d0b] overflow-x-hidden relative">
      
    
      {}
      <section className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28">
        
        {/* Background Tres Leches Cake Image with cinematic warm overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            src="./Tarta tres leches con cereza y canela.png" 
            alt="Torta Tres Leches Artesanal" 
            className="h-full w-full origin-left scale-105 object-cover object-left filter brightness-75 contrast-110 lg:object-center"
          />
            </div>

        {}
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
          
          {/* Left Column: Hero Typography & Text Content */}
          <div className="flex flex-col items-center justify-center text-center lg:col-span-8 lg:items-start lg:text-left">
            
            {/* Tag line */}
            <div className="mb-10 flex items-center justify-center lg:justify-start">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#F8DF4A] sm:text-xs">Hechos a mano · Barlovento</span>
            </div>

            {/* Main Headline with stroke styling matching reference image */}
            <h1 className="max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#FFF9F6] sm:text-6xl lg:text-7xl">
              Dulce hecho
              <br />
              <span className="text-[#F4A2B9]">para compartir.</span>
            </h1>

            {/* Description Text */}
            <p className="mt-10 max-w-xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              Postres artesanales preparados con ingredientes frescos y mucho cariño para cada ocasión.
            </p>

            {/* CTA Buttons */}
      <div className="mt-12 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
  {/* Botón Cristal sobre Madera */}
  <a 
    href="#favorita"
    className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#F8DF4A] px-6 py-3 text-xs font-bold uppercase tracking-wide !text-[#35102F] transition hover:-translate-y-0.5 hover:bg-[#FFF9F6]"
  >
    <span className="!text-[#35102F]">Ver postres</span>
    <ArrowRight size={18} className="!text-[#35102F] transition-transform group-hover:translate-x-1" />
  </a>

  {/* Enlace Secundario */}
  <a 
    href="#sobre-postre"
    className="inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:text-white"
  >
    SOBRE EL POSTRE
  </a>
</div>

          </div>

       
        </div>

        {}
        <div className="absolute bottom-8 right-8 z-30 hidden md:flex items-center justify-center">
          <div className="relative w-28 h-28 flex items-center justify-center">
            {/* Rotating SVG text */}
            <svg className="w-full h-full overflow-visible animate-spin-slow" viewBox="0 0 100 100">
              <path id="circlePath" fill="none" d="M 15, 50 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
              <text className="text-[9.5px] uppercase font-bold tracking-[0.24em] fill-[#d4c9b8]">
                <textPath href="#circlePath" startOffset="0%">
                  SIGUE · BAJANDO · SIGUE · BAJANDO ·
                </textPath>
              </text>
            </svg>
            
            {/* Center interactive button */}
            <a 
              href="#sobre-postre"
              className="absolute inset-0 m-auto w-11 h-11 rounded-full bg-[#1b1410] border border-[#443328] flex items-center justify-center text-[#f4a2b9] shadow-2xl hover:scale-110 hover:border-[#f4a2b9] transition-all cursor-pointer group"
              aria-label="Sigue bajando"
            >
              <Volume2 size={16} className="group-hover:rotate-12 transition-transform" />
            </a>
          </div>
        </div>

      </section>

   
    </div>
  );
}