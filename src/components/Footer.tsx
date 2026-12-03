import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaTiktok,
} from "react-icons/fa";
export default Footer;



function Footer() {
  return (
    <footer
      className="relative py-24 px-6 mt-28 overflow-hidden"
      style={{
        backgroundImage: "url('/Imagenes/footer.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-pink-100/85"></div>

      {/* Contenido */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">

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
          Redes Sociales
        </span>

        <h2
          className="
          mt-4
          text-4xl
          md:text-5xl
          font-bold
          text-rose-900
          "
        >
          Sígueme y descubre más diseños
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
          "
        >
          Conoce mis diseños más recientes,
          promociones y novedades.
        </p>

        {/* Redes */}
        <div className="flex justify-center gap-6 mt-12 flex-wrap">


          <a
            href="#"
            className="
            p-4
            rounded-full
            bg-white
            text-pink-600
            shadow-lg
            transition-all
            duration-300
            hover:scale-110
            hover:-translate-y-1
            hover:shadow-2xl
            active:scale-95
            "
          >
            <FaFacebookF size={28} />
          </a>


          <a
            href="https://wa.me/3321519121"
            target="_blank"
            rel="noopener noreferrer"
            className="
            p-4
            rounded-full
            bg-pink-500
            text-white
            shadow-lg
            transition-all
            duration-300
            hover:bg-pink-600
            hover:scale-110
            hover:-translate-y-1
            hover:shadow-2xl
            active:scale-95
            "
          >
            <FaWhatsapp size={28} />
          </a>

        </div>

        {/* Marca */}
        <div className="mt-16">

          <h3
            className="
            text-2xl
            font-bold
            text-rose-900
            "
          >
            Kitty Nails by Ángeles Sarahí
          </h3>

          <p className="mt-4 text-slate-600">
            © 2026 Todos los derechos reservados.
          </p>

        </div>

      </div>
    </footer>
  );
}

