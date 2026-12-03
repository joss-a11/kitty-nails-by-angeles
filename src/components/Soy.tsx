export default About;

function About() {
  return (
    <section className="bg-white py-24 px-6 mt-38">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Foto */}
          <img
            src="/Imagenes/Conoceme/hola.jpg"
            alt="Ángeles Sarahí"
            className="
            w-80
            h-80
            object-cover
            border-4
            border-pink-200
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
            hover:rotate-1
            hover:shadow-xl
            active:scale-95
            "
          />

          {/* Información */}
          <div>

            <span
              className="
              text-pink-600
              uppercase
              tracking-[0.4em]
              text-lg
              md:text-xl
              font-semibold
              "
            >
              Conóceme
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
              Ángeles Sarahí
            </h2>

            {/* Línea decorativa */}
            <div
              className="
              w-90
              h-[4px]
              bg-gradient-to-r
              from-pink-300
              via-pink-500
              to-pink-300
              rounded-full
              mt-6
              "
            ></div>

            <p
              className="
              mt-8
              text-lg
              text-slate-700
              leading-relaxed
              "
            >
              Hola, soy Ángeles Sarahí y me apasiona el arte del diseño
              de uñas. Mi objetivo es ayudar a que cada clienta se sienta
              hermosa, segura y especial a través de diseños únicos y
              personalizados.
            </p>

            <p
              className="
              mt-6
              text-lg
              text-slate-700
              leading-relaxed
              "
            >
              Cada aplicación se realiza con dedicación, cuidado y atención
              a los detalles para ofrecer un resultado elegante, moderno y
              adaptado al estilo de cada persona.
            </p>

            {/* Botones */}
            <div className="mt-10 flex flex-wrap gap-4">

              <div
                className="
                px-5
                py-3
                rounded-full
                bg-pink-50
                border
                border-pink-200
                text-pink-700
                transition-all
                duration-300
                hover:scale-105
                hover:-translate-y-1
                hover:shadow-xl
                hover:bg-pink-100
                active:scale-95
                active:bg-pink-200
                cursor-default
                "
              >
                Diseños Personalizados
              </div>

              <div
                className="
                px-5
                py-3
                rounded-full
                bg-pink-50
                border
                border-pink-200
                text-pink-700
                transition-all
                duration-300
                hover:scale-105
                hover:-translate-y-1
                hover:shadow-xl
                hover:bg-pink-100
                active:scale-95
                active:bg-pink-200
                cursor-default
                "
              >
                Atención por Cita
              </div>

              <div
                className="
                px-5
                py-3
                rounded-full
                bg-pink-50
                border
                border-pink-200
                text-pink-700
                transition-all
                duration-300
                hover:scale-105
                hover:-translate-y-1
                hover:shadow-xl
                hover:bg-pink-100
                active:scale-95
                active:bg-pink-200
                cursor-default
                "
              >
                Trabajo con Dedicación
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}


