export default Aplicaciones;

function Aplicaciones() {
  return (
    <section className="bg-white  py-24 px-6 mt-28">
      <div className="max-w-7xl mx-auto">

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
            Tipos de Aplicación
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
            Elige tu estilo favorito
          </h2>

          <div
            className="
            w-80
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
            text-lg
            text-slate-700
            max-w-3xl
            mx-auto
            "
          >
            Cada tipo de aplicación ofrece beneficios únicos.
            Encuentra la opción ideal para tu estilo, duración y comodidad.
          </p>

        </div>

        {/* Tarjetas */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {/* Acrílicas */}
          <div
            className="
            bg-white
            rounded-[2rem]
            overflow-hidden
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
            hover:-translate-y-2
            hover:shadow-2xl
            active:scale-95
            "
          >
            <img
              src="/Imagenes/Tipos/acrilicas.jpeg"
              alt="Uñas Acrílicas"
              className="
              w-full
              h-72
              object-cover
              "
            />

            <div className="p-6">

              <h3 className="text-2xl font-bold text-rose-900">
                Acrílicas
              </h3>

              <p className="text-slate-700 mt-4">
                Ideales para quienes buscan máxima duración, resistencia
                y diseños completamente personalizados.
              </p>

            </div>

          </div>

          {/* Tip */}
          <div
            className="
            bg-white
            rounded-[2rem]
            overflow-hidden
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
            hover:-translate-y-2
            hover:shadow-2xl
            active:scale-95
            "
          >
            <img
              src="/Imagenes/Tipos/esculturales.jpeg"
              alt="Uñas con Tip"
              className="
              w-full
              h-72
              object-cover
              "
            />

            <div className="p-6">

              <h3 className="text-2xl font-bold text-rose-900">
                Esculturales
              </h3>

              <p className="text-slate-700 mt-4">
                Perfectas para extender la longitud de las uñas
                con un acabado elegante y natural.
              </p>

            </div>

          </div>

          {/* Soft Gel */}
          <div
            className="
            bg-white
            rounded-[2rem]
            overflow-hidden
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
            hover:-translate-y-2
            hover:shadow-2xl
            active:scale-95
            "
          >
            <img
              src="/Imagenes/Tipos/gel.jpeg"
              alt="Uñas Soft Gel"
              className="
              w-full
              h-72
              object-cover
              "
            />

            <div className="p-6">

              <h3 className="text-2xl font-bold text-rose-900">
                Soft Gel
              </h3>

              <p className="text-slate-700 mt-4">
                Ligeras, cómodas y con un aspecto natural.
                Ideales para quienes buscan elegancia y comodidad.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

