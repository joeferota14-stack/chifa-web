import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, MessageCircle, X } from 'lucide-react'

const WA_LINK = 'https://wa.me/593224740050'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const isMenuPage = location.pathname === '/menu'

  // Links: "Menú" usa Link de router, los demás son anclas del home
  const navLinks = [
    { label: 'Menú',     to: '/menu',     isRouter: true },
    { label: 'Nosotros', to: isMenuPage ? '/#nosotros' : '#nosotros', isRouter: false },
    { label: 'Contacto', to: isMenuPage ? '/#contacto' : '#contacto', isRouter: false },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-md shadow-lg bg-negro/95' : 'bg-negro'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-rojo text-[22px] font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
          Chifa Tesoro
        </Link>

        {/* Links desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, to, isRouter }) => (
            <li key={label}>
              {isRouter ? (
                <Link
                  to={to}
                  className="text-white text-sm font-medium hover:text-rojo transition-colors duration-150"
                >
                  {label}
                </Link>
              ) : (
                <a
                  href={to}
                  className="text-white text-sm font-medium hover:text-rojo transition-colors duration-150"
                >
                  {label}
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-[#25D366] hover:bg-[#1fba58] text-white font-semibold text-sm px-6 py-2.5 rounded-full transition-colors duration-150"
        >
          <MessageCircle size={18} />
          Pedir por WhatsApp
        </a>

        {/* Hamburger mobile */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => setDrawerOpen(true)}
          aria-label="Abrir menú"
        >
          <Menu size={26} />
        </button>
      </div>

      {/* Overlay */}
      {drawerOpen && (
        <div
          ref={overlayRef}
          className="fixed inset-0 bg-black/60 z-40"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-negro z-50 flex flex-col p-8 transition-transform duration-300 ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          className="self-end text-white mb-10"
          onClick={() => setDrawerOpen(false)}
          aria-label="Cerrar menú"
        >
          <X size={26} />
        </button>

        <ul className="flex flex-col gap-6 mb-10">
          {navLinks.map(({ label, to, isRouter }) => (
            <li key={label}>
              {isRouter ? (
                <Link
                  to={to}
                  className="text-white text-lg font-medium hover:text-rojo transition-colors"
                  onClick={() => setDrawerOpen(false)}
                >
                  {label}
                </Link>
              ) : (
                <a
                  href={to}
                  className="text-white text-lg font-medium hover:text-rojo transition-colors"
                  onClick={() => setDrawerOpen(false)}
                >
                  {label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3 rounded-full transition-colors"
          onClick={() => setDrawerOpen(false)}
        >
          <MessageCircle size={18} />
          Pedir por WhatsApp
        </a>
      </div>
    </nav>
  )
}

export default Navbar
