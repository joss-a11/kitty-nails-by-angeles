export default Precios;


function Precios() {
  return (
    <section className="bg-pink-50 py-24 px-6 mt-28">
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
            Precios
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
            Elige tu servicio favorito
          </h2>

          <div
            className="
            w-100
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
            Los precios mostrados corresponden a la aplicación básica.
            Diseños personalizados, efectos, cristales, decoraciones o
            características adicionales pueden generar un costo extra.
          </p>

        </div>

        {/* Tarjetas */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {/* Esculturales */}
          <div
            className="
            bg-white
            rounded-[2rem]
            p-8
            text-center
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
            hover:-translate-y-2
            hover:shadow-2xl
            active:scale-95
            "
          >
            <h3 className="text-3xl font-bold text-rose-900">
              Esculturales
            </h3>

            <p className="mt-6 text-5xl font-bold text-pink-500">
              $180
            </p>

            <p className="mt-6 text-slate-600">
              Ideales para quienes buscan longitud,
              resistencia y un acabado elegante.
            </p>
          </div>

          {/* Acrílicas */}
          <div
            className="
            bg-white
            rounded-[2rem]
            p-8
            text-center
            shadow-lg
            border-2
            border-pink-200
            transition-all
            duration-300
            hover:scale-105
            hover:-translate-y-2
            hover:shadow-2xl
            active:scale-95
            "
          >
            <h3 className="text-3xl font-bold text-rose-900">
              Acrílicas
            </h3>

            <p className="mt-6 text-5xl font-bold text-pink-500">
              $150
            </p>

            <p className="mt-6 text-slate-600">
              Una opción duradera y versátil para
              diseños personalizados.
            </p>
          </div>

          {/* Soft Gel */}
          <div
            className="
            bg-white
            rounded-[2rem]
            p-8
            text-center
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
            hover:-translate-y-2
            hover:shadow-2xl
            active:scale-95
            "
          >
            <h3 className="text-3xl font-bold text-rose-900">
              Soft Gel
            </h3>

            <p className="mt-6 text-5xl font-bold text-pink-500">
              $100
            </p>

            <p className="mt-6 text-slate-600">
              Ligeras, cómodas y con una apariencia
              elegante y natural.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

