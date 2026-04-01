const BentoGrid = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-rojo text-xs font-semibold uppercase tracking-widest mb-2">Nuestra Historia</p>
          <h2 className="text-4xl font-bold text-negro">Por qué elegir Chifa Tesoro</h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Columna izquierda: 2 cards apiladas */}
          <div className="flex flex-col gap-4">
            {/* Card A — Crema */}
            <div className="bg-crema rounded-2xl p-8 border border-amber-100">
              <p className="text-rojo text-xs font-semibold uppercase tracking-widest mb-3">Fundado en 2010</p>
              <h3 className="text-2xl font-bold text-negro mb-3">14 años cocinando con alma</h3>
              <p className="text-gris text-sm leading-relaxed">
                Lo que empezó como un pequeño local en Carcelén se convirtió en el chifa de referencia del norte de
                Quito. Dos generaciones de la misma familia, la misma sazón de siempre.
              </p>
            </div>

            {/* Card B — Roja */}
            <div className="bg-rojo rounded-2xl p-8 text-white">
              <p className="text-red-200 text-xs font-semibold uppercase tracking-widest mb-3">Nuestra Cocina</p>
              <h3 className="text-2xl font-bold mb-3">Wok a fuego alto, ingredientes frescos</h3>
              <p className="text-red-100 text-sm leading-relaxed">
                Cada plato se prepara al momento en wok de acero al carbono. Sin precocidos, sin atajos.
                Los camarones llegan frescos cada mañana, el lomo se marina diariamente.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold">12+</div>
                  <div className="text-red-200 text-xs mt-1">Platos icónicos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">479</div>
                  <div className="text-red-200 text-xs mt-1">Reseñas ⭐</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">4.4</div>
                  <div className="text-red-200 text-xs mt-1">Rating Google</div>
                </div>
              </div>
            </div>

            {/* Card C — Negra */}
            <div className="bg-negro rounded-2xl p-8 text-white">
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-3">Horario</p>
              <h3 className="text-2xl font-bold mb-3">Abiertos todos los días</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Lunes a Domingo · 11:00 – 22:00<br />
                República Dominicana N83-06 y Alonso Díaz, Carcelén, Quito
              </p>
              <a
                href="https://wa.me/593224740050"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#25D366] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#1fba58] transition-colors"
              >
                📍 Cómo llegar
              </a>
            </div>
          </div>

          {/* Card D — Grande, segunda columna */}
          <div className="relative rounded-2xl overflow-hidden min-h-[400px] lg:min-h-full bg-gradient-to-br from-[#1A1A2E] via-[#4a1010] to-[#C0392B] flex flex-col justify-end p-8">
            {/* Patrón decorativo */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />
            {/* Emoji decorativo */}
            <div className="absolute top-8 right-8 text-7xl opacity-20 select-none">🥢</div>
            <div className="absolute top-24 left-8 text-5xl opacity-10 select-none">🍜</div>

            {/* Contenido */}
            <div className="relative z-10">
              <p className="text-dorado text-xs font-semibold uppercase tracking-widest mb-3">Tradición oriental</p>
              <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
                Sabor oriental,<br />alma quiteña.
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Fusionamos la técnica milenaria del wok chino con los sabores que reconocen los paladares
                quiteños. No es solo comida china: es chifa ecuatoriano con identidad propia.
              </p>
              <div className="flex gap-3">
                <span className="bg-white/10 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">Chaulafan</span>
                <span className="bg-white/10 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">Tallarín</span>
                <span className="bg-white/10 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">Wantán</span>
              </div>

              {/* Badge overlay */}
              <div className="absolute bottom-0 left-0 backdrop-blur-sm bg-black/40 rounded-xl px-4 py-2 -mb-2">
                <span className="text-white text-xs font-medium">🏆 El favorito de Carcelén</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BentoGrid
