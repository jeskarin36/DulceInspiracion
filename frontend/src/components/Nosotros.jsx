import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDown, Leaf, ShieldCheck, Hand, Heart, Truck } from "lucide-react";
import MarqueeStrip from "./MarqueeStrip";

const IMG = {
  fresas: "Gemini_Generated_Image_scgku9scgku9scgk.jfif",
  quesillo: "Gemini_Generated_Image_mnggfjmnggfjmngg.jfif",
  chocolate: "Gemini_Generated_Image_cwk6vvcwk6vvcwk6.jfif",
};

const VALORES = [
  { icon: Leaf, title: "100% natural", text: "Ingredientes frescos y reales en cada receta.", bg: "bg-[#23B3A6]" },
  { icon: ShieldCheck, title: "Cero químicos", text: "Sin conservantes ni saborizantes artificiales.", bg: "bg-[#F8DF4A]" },
  { icon: Hand, title: "Hecho a mano", text: "Preparado sin prisa y en pequeñas cantidades.", bg: "bg-[#E3BBEA]" },
  { icon: Heart, title: "Con cariño", text: "Cocinamos como para la familia, porque así nació.", bg: "bg-[#9CBC96]" },
];

const PASOS = [
  { n: "01", title: "Elegimos con cuidado", text: "Ingredientes frescos, comprados para tu pedido." },
  { n: "02", title: "Horneamos y armamos", text: "Todo a mano, con recetas de casa." },
  { n: "03", title: "Empacamos con amor", text: "Listo para compartir, fresco y bien presentado." },
  { n: "04", title: "Llegamos a tu puerta", text: "Pides por WhatsApp y lo llevamos a tu mesa." },
];

const CINTA_1 = ["Postres con crema", "Tres leches", "Brownies", "Quesillo", "Tortas", "Gelatina mosaico"];
const CINTA_2 = ["Hecho en casa", "Compartido con amor"];

export default function Nosotros() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="jk-about">
      <style>{`
        .jk-about {
          --purple:#5C1056; --plum:#3B0937; --cream:#FFF9F6; --pink:#E63B8B;
          --pink-soft:#f4a2b9; --teal:#23B3A6; --lilac:#E3BBEA; --gold:#E8C372;
          --yellow:#F8DF4A; --sage:#9CBC96;
          background:var(--cream); color:var(--purple);
          font-family:var(--font-body); overflow:hidden;
        }
        .jk-about *,.jk-about *::before,.jk-about *::after{box-sizing:border-box}

        /* Respiración tipográfica para que los títulos no se encimen. */
        .jk-title{font-family:var(--font-heading);font-weight:900;text-transform:uppercase;letter-spacing:-.025em;line-height:1.02}
        .jk-serif{font-family:var(--font-heading);font-weight:700;letter-spacing:-.005em;line-height:1.25}
        .jk-about h1,.jk-about h2,.jk-about h3{overflow-wrap:break-word}
        .jk-about p{line-height:1.85}

        /* Títulos con relleno sólido */
        .jk-outline-light{color:transparent;-webkit-text-stroke:2px #f4efe6;transition:color .5s ease;filter:drop-shadow(0 6px 10px rgba(0,0,0,.25))}
        .jk-outline-light:hover{color:#f4efe6}

        .jk-reveal{opacity:1;transform:translateY(0)}
        .jk-reveal.is-visible{animation:jk-enter .75s cubic-bezier(.2,.7,.2,1) both}
        @keyframes jk-enter{from{opacity:.35;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}

        .jk-product-img{width:100%;height:100%;object-fit:contain;display:block;transition:transform .6s cubic-bezier(.2,.7,.2,1)}
        .jk-product-frame:hover .jk-product-img{transform:scale(1.045) rotate(-1deg)}

        .jk-marquee{display:flex;width:max-content;animation:jk-scroll 28s linear infinite}
        .jk-marquee-slow{animation-duration:40s;animation-direction:reverse}
        @keyframes jk-scroll{to{transform:translateX(-50%)}}

        .jk-handwriting{font-family:var(--font-body)}
        .jk-paper{background-color:var(--cream);background-image:radial-gradient(#5C1056 .45px,transparent .45px);background-size:8px 8px;background-blend-mode:soft-light}

        .jk-card{transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s ease}
        .jk-card:hover{transform:translateY(-6px) rotate(-.6deg);box-shadow:0 22px 40px rgba(0,0,0,.25)}
        .jk-catalog-button{
          border:0!important;
          background:#5C1056!important;
          color:#F8DF4A!important;
          text-decoration:none;
        }
        .jk-catalog-button:hover{background:#3B0937!important;color:#F8DF4A!important}
        .jk-catalog-button svg{color:#F8DF4A!important}

        .jk-badge-spin{animation:jk-spin 18s linear infinite}
        @keyframes jk-spin{to{transform:rotate(360deg)}}

        .jk-about a:focus-visible{outline:3px solid var(--teal);outline-offset:4px}
        @media(prefers-reduced-motion:reduce){.jk-about *,.jk-about *::before,.jk-about *::after{animation:none!important;transition:none!important}}
      `}</style>

      {/* ============ HERO ============ */}
      <section className="jk-hero relative isolate flex min-h-screen items-center overflow-hidden pb-16 pt-28 text-[#f4efe6]">
        <div className="jk-hero-bg" aria-hidden="true" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
          <div className="jk-hero-copy flex flex-col items-center justify-center text-center lg:col-span-8 lg:items-start lg:text-left">
            <div className="mb-10 flex items-center justify-center lg:justify-start">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#F8DF4A]">Nuestra historia · hecha en casa</span>
            </div>

            <h1 className="max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#FFF9F6] sm:text-6xl lg:text-7xl">
              Hechos con amor
              <br />
              <span className="text-[#F4A2B9]">y compartidos contigo.</span>
            </h1>

            <p className="mt-10 max-w-xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              Recetas caseras con sabor auténtico y mucho cariño en cada detalle.
            </p>

            <div className="mt-12 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Link
                to="/catalogo"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#F8DF4A] px-6 py-3 text-xs font-bold uppercase tracking-wide !text-[#35102F] transition hover:-translate-y-0.5 hover:bg-[#FFF9F6]"
              >
                <span className="!text-[#35102F]">Ver postres</span>
                <ArrowUpRight size={18} className="!text-[#35102F] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
              <a
                href="#nuestra-historia"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:text-white"
              >
                Nuestra historia <ArrowDown size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 z-30 hidden items-center justify-center md:flex">
          <div className="relative flex h-28 w-28 items-center justify-center">
            <svg aria-hidden="true" className="jk-badge-spin h-full w-full overflow-visible" viewBox="0 0 100 100">
              <path id="jk-about-ring" fill="none" d="M 15, 50 a 35,35 0 1,1 70,0 a 35,35 0 0,1 -70,0" />
              <text className="fill-[#d4c9b8] text-[9.5px] font-bold uppercase tracking-[0.24em]">
                <textPath href="#jk-about-ring">SIGUE · BAJANDO · SIGUE · BAJANDO ·</textPath>
              </text>
            </svg>
            <a
              href="#nuestra-historia"
              className="absolute m-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#443328] bg-[#1b1410] text-[#f4a2b9] shadow-2xl transition-all hover:scale-110 hover:border-[#f4a2b9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4a2b9]"
              aria-label="Bajar a nuestra historia"
            >
              <ArrowDown size={16} />
            </a>
          </div>
        </div>

        <style>{`
          .jk-hero{background:#3B0937;isolation:isolate}
          .jk-hero-bg{
            position:absolute;inset:0;z-index:-3;
            background-image:url('/Delicias Dulces sobre Mármol Vecino.png');
            background-size:cover;background-position:center left;background-repeat:no-repeat;
            filter:none;
          }
          .jk-hero::before{content:"";position:absolute;inset:0;z-index:-2;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,.58) 0%,rgba(0,0,0,.32) 48%,rgba(0,0,0,.08) 100%)}
          .jk-hero-copy{animation:jk-copy-enter .85s cubic-bezier(.2,.75,.2,1) both}
          @keyframes jk-copy-enter{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
          @media(max-width:1023px){.jk-hero-bg{background-position:left 0 center}}
        `}</style>
      </section>

      {/* ============ CINTA AMARILLA ============ */}
     <MarqueeStrip/>


{/* ============ HISTORIA ============ */}
<section
  id="nuestra-historia"
  className="jk-paper relative px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-32"
>
  <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[.95fr_1fr] lg:gap-24">

    {/* ============ COLLAGE DE POSTRES ============ */}
    <div
      data-reveal
      className="jk-reveal relative mx-auto w-full max-w-[510px]"
    >
      {/* Fondo amarillo decorativo */}
      <div className="absolute -left-3 top-6 h-3/4 w-4/5 bg-[#E8C372] sm:-left-6 sm:top-10" />

      <div className="relative ml-3 grid grid-cols-[1.1fr_.9fr] items-start gap-3 sm:ml-6 sm:gap-4">

        {/* Imagen principal */}
        <div className="jk-product-frame relative h-[330px] rotate-[-2deg] border-[6px] border-[#FFF9F6] bg-[#F5E8DA] p-2 shadow-lg sm:h-[450px]">
          <img
            src={IMG.quesillo}
            alt="Postre de quesillo y chocolate artesanal"
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
        </div>

        {/* Imágenes secundarias */}
        <div className="flex flex-col gap-4 pt-10 sm:gap-5 sm:pt-14">

          <div className="jk-product-frame h-[145px] rotate-[2deg] border-[5px] border-[#FFF9F6] bg-[#F5E8DA] p-1 shadow-md sm:h-[195px]">
            <img
              src={IMG.fresas}
              alt="Postres de fresas en vasos"
              className="h-full w-full object-cover object-center"
              loading="lazy"
            />
          </div>

          <div className="jk-product-frame h-[160px] rotate-[-1deg] border-[5px] border-[#FFF9F6] bg-[#F5E8DA] p-1 shadow-md sm:h-[210px]">
            <img
              src={IMG.chocolate}
              alt="Postre de chocolate artesanal"
              className="h-full w-full object-cover object-center"
              loading="lazy"
            />
          </div>

        </div>
      </div>

      {/* Texto decorativo */}
      <span className="jk-handwriting absolute -bottom-8 left-0 rotate-[-9deg] text-5xl text-[#E63B8B] sm:-bottom-10 sm:text-6xl">
        con amor!
      </span>
    </div>

    {/* ============ TEXTO DE HISTORIA ============ */}
    <div data-reveal className="jk-reveal pt-5 lg:pt-0">

      <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#C42A72] sm:text-xs">
        Nuestra historia
      </p>

      <h2 className="jk-title text-[clamp(2.8rem,5.5vw,5.3rem)]">
        Todo empezó
        <span className="mt-2 block text-[#5C1056]">
          en casa<span className="text-[#E63B8B]">.</span>
        </span>
      </h2>

      <div className="mt-7 max-w-xl space-y-5 text-sm leading-7 text-[#5C1056]/80 sm:text-base sm:leading-8">
        <p>
          Soy Jeskarin. Crecí viendo a mi mamá preparar postres los fines
          de semana. Entre recetas, aromas y momentos compartidos, la
          cocina se convirtió en un lugar especial para mí.
        </p>

        <p>
          Después llegaron las ganas de preparar mis propios dulces y
          compartirlos con familiares y amigos. Poco a poco, esa ilusión
          se convirtió en este pequeño emprendimiento.
        </p>

        <p>
          Hoy seguimos preparando nuestros postres en casa, cuidando los
          detalles y poniendo cariño en cada pedido.
        </p>
      </div>

      <div className="mt-8 flex items-center gap-4 border-t border-[#5C1056]/15 pt-6">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#23B3A6] text-lg text-white">
          ♡
        </span>

        <p className="text-xs font-bold leading-5 sm:text-sm">
          Gracias por formar parte de esta historia.
        </p>
      </div>

    </div>
  </div>
</section>
    

      {/* ============ DEL HORNO A TU PUERTA (verde salvia) ============ */}
      <section className="relative overflow-hidden bg-[#23B3A6] px-6 py-20 text-[#2A0628] sm:px-10 sm:py-28 lg:px-16">
        <div aria-hidden="true" className="absolute -left-10 top-10 h-28 w-56 rounded-full bg-white/25" />
        <div aria-hidden="true" className="absolute right-10 top-24 h-20 w-44 rounded-full bg-white/25" />

        <div className="relative mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#2A0628]/40 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[.2em]">
            <Truck size={14} /> Llegamos hasta tu puerta
          </p>
          <h2 data-reveal className="jk-reveal jk-title mt-6 text-[clamp(2.8rem,6vw,5.6rem)] text-[#FFF9F6]">
            Así hacemos<span className="block">cada pedido<span className="text-[#5C1056]">.</span></span>
          </h2>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PASOS.map((p) => (
              <div key={p.n} data-reveal className="jk-reveal border-t-[3px] border-[#2A0628] pt-5">
                <span className="jk-title block text-5xl text-[#FFF9F6]">{p.n}</span>
                <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
                <p className="mt-1 text-sm leading-6">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CINTA TURQUESA ============ */}
      <div className="overflow-hidden bg-[#5C1056] py-5 text-[#fffbff]">
        <div className="jk-marquee jk-marquee-slow">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {[0, 1, 2].flatMap((r) =>
                CINTA_2.map((item, i) => (
                  <span key={`${r}-${item}`} className="flex items-center gap-8 whitespace-nowrap px-6 text-xl font-medium sm:text-2xl">
                    {item}
                    <span className={i === 0 ? "text-[#F8DF4A]" : "text-[#E63B8B]"}>{i === 0 ? "✳" : "♥"}</span>
                  </span>
                ))
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ============ CIERRE AMARILLO ============ */}
      <section className="relative overflow-hidden bg-[#F8DF4A] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-32">
        <div aria-hidden="true" className="absolute -right-20 top-16 h-64 w-64 rounded-full border-[40px] border-[#E63B8B]/15" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_.9fr] lg:gap-16">
          <div data-reveal className="jk-reveal relative z-10">
            <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#B3205F] sm:text-xs">¿Lista para endulzar tu día?</p>
            <h2 className="jk-title text-[clamp(3.1rem,7vw,6.8rem)] text-[#5C1056]">
              <span className="block pb-[0.08em]">Descubre</span>
              <span className="block pb-[0.08em]">nuestros</span>
              <span className="block">postres<span className="text-[#E63B8B]">.</span></span>
            </h2>
            <p className="mt-8 max-w-md text-sm leading-[1.85] text-[#5C1056]/80 sm:text-base">
              Un antojo, una celebración o simplemente las ganas de comer algo rico. Tenemos algo dulce para ti.
            </p>
            <Link
              to="/catalogo"
              className="jk-catalog-button group relative z-50 mt-9 inline-flex min-h-14 items-center gap-4 rounded-full px-8 py-4 text-sm font-extrabold uppercase tracking-[0.12em] shadow-[0_12px_30px_rgba(92,16,86,0.25)] transition hover:-translate-y-1 sm:text-base"
            >
              Ver catálogo
              <ArrowUpRight size={20} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>

          <div data-reveal className="jk-reveal relative mx-auto w-full max-w-[530px]">
            <div className="absolute inset-0 translate-x-4 translate-y-4 bg-[#23B3A6] sm:translate-x-6 sm:translate-y-6" />
            <div className="jk-product-frame relative flex h-[330px] items-center justify-center border-[5px] border-[#FFF9F6] bg-[#F5E8DA] p-3 sm:h-[440px]">
              <img src={IMG.chocolate} alt="Postre de chocolate para compartir" className="jk-product-img" loading="lazy" />
            </div>
            <span className="absolute -left-3 -top-5 rotate-[-7deg] bg-[#E63B8B] px-4 py-3 text-xs font-extrabold uppercase text-white sm:-left-5 sm:px-6 sm:py-4">
              Un dulce capricho ♥
            </span>
          </div>
        </div>
        <div className="relative mx-auto mt-16 max-w-7xl border-t border-[#5C1056]/20 pt-5 text-[10px] font-semibold text-[#5C1056]/70 sm:text-xs">
          Jeskarin · Repostería artesanal hecha en casa.
        </div>
      </section>
    </main>
  );
}