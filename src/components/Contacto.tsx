export default Contacto;

function Contacto() {
  return (
    <section className="bg-white py-24 px-6 mt-28">
      <div className="max-w-4xl mx-auto text-center">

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
          Contacto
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
          Agenda tu cita
        </h2>

        <div
          className="
          w-90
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
          md:text-xl
          text-slate-700
          "
        >
          ¿Lista para lucir unas uñas increíbles?
        </p>

        <a
          href="https://wa.me/3321519121"
          target="_blank"
          rel="noopener noreferrer"
          className="
          inline-flex
          items-center
          justify-center
          mt-12
          px-10
          py-5
          rounded-full
          bg-pink-500
          text-white
          text-lg
          font-semibold
          shadow-lg
          transition-all
          duration-300
          hover:bg-pink-600
          hover:scale-105
          hover:-translate-y-1
          hover:shadow-2xl
          active:scale-95
          "
        >
           Agendar por WhatsApp
        </a>

      </div>
    </section>
  );
}

