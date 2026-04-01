// SVG íconos de redes sociales (no disponibles en lucide-react)
const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="white" stroke="none" />
  </svg>
)
const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" stroke="none" />
  </svg>
)

const Footer = () => {
  return (
    <footer className="bg-negro pt-16 pb-8 px-6" id="contacto">
      <div className="max-w-6xl mx-auto">
        {/* Grid principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">

          {/* Col 1 — Marca */}
          <div>
            <p className="text-[22px] font-bold text-rojo mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
              Chifa Tesoro
            </p>
            <p className="text-slate-400 text-sm italic">Sabor oriental, alma quiteña.</p>
            <p className="text-slate-500 text-sm mt-3 leading-relaxed">
              El chifa de referencia del norte de Quito desde 2010. Cocina fresca, porciones reales y la sazón que te hace volver.
            </p>
            <div className="flex gap-3 mt-5">
              {[FacebookIcon, InstagramIcon, YoutubeIcon].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-rojo flex items-center justify-center transition-colors duration-150"
                  aria-label="Red social"
                >
                  <Icon />
                </button>
              ))}
            </div>
          </div>

          {/* Col 2 — Menú */}
          <div>
            <p className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Menú</p>
            {['Arroces & Chaulafan', 'Tallarines', 'Carnes', 'Mariscos', 'Sopas', 'Entradas & Combos'].map(item => (
              <a
                key={item}
                href="#menu"
                className="text-slate-400 text-sm hover:text-white transition-colors block mb-2"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Col 3 — Servicios */}
          <div>
            <p className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Servicios</p>
            {['Comer en local', 'Para llevar (Pickup)', 'Delivery a domicilio', 'Pedidos por WhatsApp', 'Grupos y eventos'].map(item => (
              <span key={item} className="text-slate-400 text-sm block mb-2">{item}</span>
            ))}
          </div>

          {/* Col 4 — Contacto */}
          <div>
            <p className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Contacto</p>
            <div className="space-y-3">
              <p className="text-slate-400 text-sm">
                📍 República Dominicana N83-06 y Alonso Díaz, Carcelén, Quito
              </p>
              <p className="text-slate-400 text-sm">
                🕐 Lun–Dom · 11:00 – 22:00
              </p>
              <a
                href="tel:+593224740050"
                className="text-slate-400 text-sm hover:text-white transition-colors block"
              >
                📞 (02) 247-4050
              </a>
              <a
                href="https://wa.me/593224740050"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 text-sm hover:text-white transition-colors block"
              >
                💬 WhatsApp directo
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-rojo/30" />

        {/* Copyright */}
        <p className="text-center text-slate-600 text-xs pt-8">
          © 2025 Chifa Tesoro · Carcelén, Quito · Todos los derechos reservados
        </p>
      </div>
    </footer>
  )
}

export default Footer
