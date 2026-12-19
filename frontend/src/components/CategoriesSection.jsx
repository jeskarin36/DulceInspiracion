import { ArrowUpRight } from "lucide-react";

const products = [
  {
    category: "Tortas",
    name: "Torta de chocolate",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    color: "bg-primary",
    position: "object-center",
    className: "md:-translate-y-6",
  },
  {
    category: "Tortas",
    name: "Torta caserita",
    image:
      "https://images.unsplash.com/photo-1602351447937-745cb720612f?auto=format&fit=crop&w=900&q=85",
    color: "bg-secondary",
    position: "object-center",
    className: "md:translate-y-8",
  },
  {
    category: "Quesillos",
    name: "Quesillo venezolano",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85",
    color: "bg-secondary",
    position: "object-center",
    className: "md:-translate-y-10",
  },
  {
    category: "Quesillos",
    name: "Quesillo casero",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",
    color: "bg-primary",
    position: "object-center",
    className: "md:translate-y-3",
  },
];

export default function TortasQuesillos() {
  return (
    <section className="relative overflow-hidden bg-cream px-5 py-24 sm:px-8 md:px-12 lg:px-16 lg:py-32">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mx-auto mb-16 max-w-4xl text-center md:mb-20">

        <span className="mb-5 inline-flex items-center gap-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-primary">
          <span className="h-2 w-2 rounded-full bg-primary" />

          De la cocina para ti

          <span className="h-2 w-2 rounded-full bg-secondary" />
        </span>

        <h2 className="font-heading text-5xl font-semibold leading-[0.88] tracking-[-0.045em] text-brown sm:text-6xl md:text-7xl lg:text-[6rem]">

          Para esos días que

          <span className="block italic text-primary">
            piden algo dulce.
          </span>

        </h2>

        <p className="mx-auto mt-7 max-w-xl font-body text-sm leading-6 text-brown-soft sm:text-base">
          Tienes el antojo, yo pongo el dulce.
          <br className="hidden sm:block" />
          Mira dos de los consentidos que salen de mi cocina.
        </p>

      </div>


      {/* =====================================================
          PRODUCTOS
      ===================================================== */}

      <div
        className="
          mx-auto
          flex
          max-w-[1250px]
          items-end
          justify-start
          gap-3
          overflow-x-auto
          px-3
          pb-12
          pt-10

          sm:gap-5

          md:grid
          md:grid-cols-4
          md:gap-5
          md:overflow-visible
          md:px-0
          lg:gap-8
        "
      >

        {products.map((product, index) => (
          <ProductShape
            key={product.name}
            product={product}
            index={index}
          />
        ))}

      </div>


      {/* =====================================================
          CTA
      ===================================================== */}

      <div className="mt-6 flex justify-center">

        <a
          href="#catalogo"
          className="
            group
            inline-flex
            items-center
            gap-3

            rounded-full

            border-2
            border-primary

            bg-transparent

            px-7
            py-3.5

            font-body
            text-sm
            font-bold
            text-primary

            transition-all
            duration-300

            hover:bg-primary
            hover:text-primary-foreground
            hover:-translate-y-1
          "
        >
          Ver todos los postres

          <ArrowUpRight
            size={18}
            className="
              transition-transform
              duration-300
              group-hover:rotate-6
            "
          />
        </a>

      </div>

    </section>
  );
}


/* ============================================================
   PRODUCT SHAPE
============================================================ */

function ProductShape({ product, index }) {
  return (
    <article
      className={`
        group
        relative
        w-[245px]
        min-w-[245px]

        sm:w-[270px]
        sm:min-w-[270px]

        md:w-auto
        md:min-w-0

        ${product.className}

        transition-transform
        duration-500
        ease-out

        hover:z-20
        hover:-translate-y-4
      `}
    >

      {/* ======================================================
          COLOR BEHIND
      ====================================================== */}

      <div
        className={`
          absolute
          -inset-3
          -top-5

          ${product.color}

          organic-bg-${index}

          opacity-95

          transition-transform
          duration-500

          group-hover:scale-[1.04]
        `}
      />


      {/* ======================================================
          IMAGE
      ====================================================== */}

      <div
        className={`
          relative
          aspect-[0.68]
          overflow-hidden

          organic-image-${index}

          bg-cream-dark

          border-2
          border-brown

          shadow-[5px_6px_0_rgba(62,41,33,0.10)]

          transition-all
          duration-500

          group-hover:shadow-[8px_10px_0_rgba(62,41,33,0.15)]
        `}
      >

        <img
          src={product.image}
          alt={product.name}
          className={`
            h-full
            w-full
            object-cover
            ${product.position}

            transition-transform
            duration-700
            ease-out

            group-hover:scale-110
          `}
        />


        {/* ==================================================
            PHOTO OVERLAY
        ================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-t
            from-brown/60
            via-brown/5
            to-transparent
          "
        />


        {/* ==================================================
            CATEGORY
        ================================================== */}

        <div className="absolute left-5 top-5">

          <span
            className="
              rounded-full
              bg-cream-light/95
              px-3
              py-1.5

              font-body
              text-[10px]
              font-bold
              uppercase
              tracking-[0.14em]

              text-brown

              backdrop-blur-sm
            "
          >
            {product.category}
          </span>

        </div>


        {/* ==================================================
            TEXT
        ================================================== */}

        <div className="absolute bottom-0 left-0 right-0 p-5">

          <h3
            className="
              max-w-[190px]

              font-heading
              text-3xl
              font-semibold
              leading-[0.92]

              text-white

              sm:text-[2rem]
            "
          >
            {product.name}
          </h3>


          <div
            className="
              mt-4
              flex
              h-10
              w-10
              items-center
              justify-center

              rounded-full

              bg-primary
              text-primary-foreground

              transition-all
              duration-300

              group-hover:rotate-6
              group-hover:bg-secondary
            "
          >
            <ArrowUpRight size={18} />
          </div>

        </div>

      </div>

    </article>
  );
}