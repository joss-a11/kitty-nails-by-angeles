export default Header;

function Header() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/Imagenes/header.png')",
        backgroundSize: "cover",
        backgroundPosition: "right center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay Rosa Pastel */}
      <div className="absolute inset-0 bg-pink-100/85"></div>

      {/* Contenido */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        <h1
          className="
          text-6xl
          sm:text-7xl
          md:text-8xl
          lg:text-9xl
          font-bold
          text-rose-900
          tracking-tight
          "
        >
          Kitty Nails
        </h1>

        <h2
        
          className="
          mt-20
          text-3xl
          md:text-4xl
          lg:text-5xl
          font-light
          tracking-widest
          text-pink-700
          "
        >
          Ángeles Sarahí
        </h2>

        <div className="w-24 h-[2px] bg-pink-400 mx-auto mt-6 rounded-full"></div>

        <p
          className="
          mt-8
          text-lg
          md:text-xl
          lg:text-2xl
          text-slate-700
          leading-relaxed
          max-w-3xl
          mx-auto
          "
        >
          Realizando tu belleza con diseños únicos,
          femeninos y llenos de estilo.
        </p>

      </div>
    </section>
  );
}

