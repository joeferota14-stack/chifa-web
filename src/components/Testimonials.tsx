import { useEffect, useRef, useState } from 'react'
import { testimonials, type Testimonial } from '../data/testimonials'

const Stars = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5 mb-4">
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} style={{ color: i < rating ? '#D4A017' : '#D1D5DB', fontSize: '16px' }}>★</span>
    ))}
  </div>
)

const TestimonialCard = ({ t, visible }: { t: Testimonial; visible: boolean }) => (
  <div
    className={`relative bg-white rounded-2xl p-7 shadow-sm border border-gray-100 transition-all duration-500 ${
      visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
    }`}
  >
    {/* Comilla decorativa */}
    <span
      className="absolute top-4 right-5 text-rojo/20 leading-none select-none pointer-events-none"
      style={{ fontFamily: 'var(--font-heading)', fontSize: '72px' }}
    >
      "
    </span>

    <Stars rating={t.rating} />
    <p className="text-[15px] text-gris italic leading-relaxed relative z-10">"{t.quote}"</p>
    <hr className="border-gray-100 my-4" />
    <p className="font-bold text-[15px] text-grafito">{t.name}</p>
    <p className="text-[13px] text-gris">{t.city} · {t.service}</p>
  </div>
)

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="bg-crema py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-rojo text-xs font-semibold uppercase tracking-widest mb-2">Clientes satisfechos</p>
          <h2 className="text-4xl font-bold text-negro">Lo que dicen nuestros clientes</h2>
          <p className="text-gris mt-3 text-base">479 familias quiteñas ya confían en nosotros.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={t.name + i}
              t={t}
              visible={visible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
