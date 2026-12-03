export default Eleccion;
import { AiFillPhone } from 'react-icons/ai'
import { ImPencil } from 'react-icons/im'
import { GoBriefcase } from 'react-icons/go'
import { GoBookmark } from 'react-icons/go'

function Eleccion() {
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
            Kitty Nails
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
            ¿Por qué elegirme?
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
            Cada cita está pensada para brindarte una experiencia
            cómoda, personalizada y llena de detalles que harán
            lucir tus uñas increíbles.
          </p>

        </div>

        {/* Tarjetas */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">

          <div
            className="
            bg-pink-50
            p-8
            rounded-[2rem]
            shadow-md
            transition-all
            duration-300
            hover:scale-105
            hover:-translate-y-1
            hover:shadow-xl
            active:scale-95
            "
          >
            <div className="text-5xl"></div>
            <AiFillPhone className="text-5xl text-pink-500" />
            <h3 className="mt-5 text-2xl font-bold text-rose-900">
              Atención Personalizada
            </h3>

            <p className="mt-4 text-slate-700">
              Cada diseño se adapta a tus gustos,
              necesidades y estilo personal.
            </p>
          </div>

          <div
            className="
            bg-pink-50
            p-8
            rounded-[2rem]
            shadow-md
            transition-all
            duration-300
            hover:scale-105
            hover:-translate-y-1
            hover:shadow-xl
            active:scale-95
            "
          >
            <div className="text-5xl"></div>
            <ImPencil className="text-5xl text-pink-500" />
            <h3 className="mt-5 text-2xl font-bold text-rose-900">
              Diseños Únicos
            </h3>

            <p className="mt-4 text-slate-700">
              Cada trabajo se realiza con creatividad
              y atención a los detalles.
            </p>
          </div>

          <div
            className="
            bg-pink-50
            p-8
            rounded-[2rem]
            shadow-md
            transition-all
            duration-300
            hover:scale-105
            hover:-translate-y-1
            hover:shadow-xl
            active:scale-95
            "
          >
            <div className="text-5xl"></div>
            <GoBriefcase className="text-5xl text-pink-500" />
            <h3 className="mt-5 text-2xl font-bold text-rose-900">
              Trabajo con Dedicación
            </h3>

            <p className="mt-4 text-slate-700">
              Cada cita es realizada con paciencia,
              cuidado y compromiso.
            </p>
          </div>

          <div
            className="
            bg-pink-50
            p-8
            rounded-[2rem]
            shadow-md
            transition-all
            duration-300
            hover:scale-105
            hover:-translate-y-1
            hover:shadow-xl
            active:scale-95
            "
          >
            <div className="text-5xl"></div>
            <GoBookmark className="text-5xl text-pink-500" />
            <h3 className="mt-5 text-2xl font-bold text-rose-900">
              Calidad y Detalle
            </h3>

            <p className="mt-4 text-slate-700">
              Buscando siempre acabados elegantes,
              limpios y duraderos.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

