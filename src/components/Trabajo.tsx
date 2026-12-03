
export default Trabajo;

function Trabajo() {
  return (
    <section className="bg-white py-24 px-6 mt-28">
      <div className="max-w-6xl mx-auto">

        {/* Encabezado */}
        <div className="text-center">

          <span
            className="
            uppercase
            tracking-[0.4em]
            text-lg
            md:text-xl
            font-semibold
            text-pink-600
            "
          >
            Mi Trabajo
          </span>

          <h2
            className="
            mt-4
            text-4xl
            md:text-5xl
            lg:text-6xl
            font-bold
            text-rose-900
            "
          >
            Algunos de mis diseños
          </h2>

          <div
            className="
            w-110
            h-[4px]
            bg-gradient-to-r
            from-pink-300
            via-pink-500
            to-pink-300
            rounded-full
            mx-auto
            mt-6
            "
          ></div>

          <p
            className="
            mt-8
            mb-28
            text-lg
            text-slate-700
            leading-relaxed
            max-w-3xl
            mx-auto
            "
          >
            Cada diseño es elaborado con dedicación,
            creatividad y atención a los detalles para
            ofrecer resultados únicos y personalizados.
          </p>

        </div>

        {/* Imágenes */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">

          <img
            src="/Imagenes/Trabajos/trabajo1.jpeg"
            alt="Diseño de uñas 1"
            className="
            w-full
            h-[500px]
            object-cover
            rounded-[2rem]
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
            hover:-translate-y-2
            hover:shadow-2xl
            active:scale-95
            "
          />

          <img
            src="/Imagenes/Trabajos/trabajo2.jpeg"
            alt="Diseño de uñas 2"
            className="
            w-full
            h-[500px]
            object-cover
            rounded-[2rem]
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
            hover:-translate-y-2
            hover:shadow-2xl
            active:scale-95
            "
          />

        </div>

      </div>
    </section>
  );
}

