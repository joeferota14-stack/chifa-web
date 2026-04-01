import { Award, Clock, Star, Truck } from 'lucide-react'

const badges = [
  {
    icon: <Star size={40} color="#D4A017" />,
    title: '4.4 estrellas en Google',
    desc: '479 reseñas verificadas de clientes reales de Quito y Carcelén.',
  },
  {
    icon: <Award size={40} color="#D4A017" />,
    title: '14 años de experiencia',
    desc: 'Desde 2010 preparando platos orientales con sazón que nos distingue.',
  },
  {
    icon: <Clock size={40} color="#C0392B" />,
    title: 'Abiertos todos los días',
    desc: 'Lunes a Domingo de 11:00 a 22:00. Siempre disponibles para ti.',
  },
  {
    icon: <Truck size={40} color="#C0392B" />,
    title: 'Delivery y para llevar',
    desc: 'Comer en local, pickup express o delivery coordinado a tu zona.',
  },
]

const TrustBadges = () => {
  return (
    <section className="bg-crema py-20 px-6" id="nosotros">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-rojo text-xs font-semibold uppercase tracking-widest mb-2">Confianza</p>
        <h2 className="text-4xl font-bold text-negro">Razones para elegirnos</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {badges.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-md hover:border-red-200 transition-all duration-200"
            >
              <div className="flex justify-center mb-5">{icon}</div>
              <h3 className="font-bold text-[18px] text-negro mb-2">{title}</h3>
              <p className="text-[14px] text-gris leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustBadges
