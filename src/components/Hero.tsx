const WA_LINK = 'https://wa.me/593224740050'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Fondo con imagen real de comida china */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1563245372-f21724e3856d?w=1920&q=80')` }}
      />
      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Contenido */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-32 text-center w-full">
        {/* Pill label */}
        <span className="inline-block border border-red-500/40 bg-red-500/10 text-red-300 rounded-full text-sm px-4 py-1.5 mb-6 opacity-0 animate-fadeInUp">
          🍜 Carcelén, Quito · Desde 2010
        </span>

        {/* Título */}
        <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 opacity-0 animate-fadeInUp delay-150">
          El tesoro de Quito<br />en cada plato.
        </h1>

        {/* Subheadline */}
        <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10 opacity-0 animate-fadeInUp delay-300">
          Auténtica cocina chino-ecuatoriana preparada al momento, con ingredientes frescos y la sazón
          que nos hace el favorito de Carcelén desde hace 14 años.
        </p>

        {/* Botones */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 opacity-0 animate-fadeInUp delay-450">
          <a
            href="#menu"
            className="bg-rojo hover:bg-rojo-dark text-white font-semibold rounded-xl px-8 py-4 transition-colors duration-200"
          >
            Ver Menú Completo
          </a>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white/70 text-white hover:bg-white/10 font-semibold rounded-xl px-8 py-4 transition-colors duration-200"
          >
            Pedir por WhatsApp
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 opacity-0 animate-fadeInUp delay-600">
          <span className="text-white/70 text-sm">⭐ 4.4 Google · 479 reseñas</span>
          <span className="text-white/30 hidden sm:inline">|</span>
          <span className="text-white/70 text-sm">14 años de trayectoria</span>
          <span className="text-white/30 hidden sm:inline">|</span>
          <span className="text-white/70 text-sm">Abierto todos los días</span>
        </div>
      </div>
    </section>
  )
}

export default Hero
