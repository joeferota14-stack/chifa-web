import Navbar from '../components/Navbar'
import MenuGrid from '../components/MenuGrid'
import Footer from '../components/Footer'

const MenuPage = () => {
  return (
    <>
      <Navbar />

      {/* Hero pequeño */}
      <section className="relative flex items-center overflow-hidden" style={{ minHeight: '280px' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A2E] via-[#3d0c09] to-[#C0392B]" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 pt-24 pb-12 text-center">
          <p className="inline-block border border-red-500/40 bg-red-500/10 text-red-300 rounded-full text-sm px-4 py-1.5 mb-4">
            🍜 Carcelén, Quito · Desde 2010
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">
            Nuestro Menú Completo
          </h1>
          <p className="text-slate-300 text-base max-w-xl mx-auto">
            Todos los precios incluyen{' '}
            <span className="text-dorado font-semibold">10% de descuento pagando en efectivo</span>.
            Porciones generosas, ingredientes frescos, preparado al momento.
          </p>
        </div>
      </section>

      <MenuGrid />
      <Footer />
    </>
  )
}

export default MenuPage
