import { Gem, Phone, Zap } from 'lucide-react'

const props = [
  {
    icon: <Phone size={32} color="white" />,
    title: 'Sin apps ni comisiones',
    desc: 'Llámanos o escribe al WhatsApp directamente.',
  },
  {
    icon: <Zap size={32} color="white" />,
    title: 'Listo en minutos',
    desc: 'Pickup en 15 min. Delivery coordinado por zona.',
  },
  {
    icon: <Gem size={32} color="white" />,
    title: 'Precio honesto, porción real',
    desc: 'Lo que ves en el menú es lo que recibes.',
  },
]

const WA_LINK = 'https://wa.me/593224740050'

const CTABanner = () => {
  return (
    <section className="bg-gradient-to-r from-[#C0392B] to-[#922B21] py-20 px-6 text-center text-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-white leading-tight">
          ¿Antojo de chifa? Haz tu pedido ahora.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
          {props.map(({ icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center text-center">
              <div className="mb-4">{icon}</div>
              <p className="font-bold text-[16px] mb-1">{title}</p>
              <p className="text-[14px] text-white/80">{desc}</p>
            </div>
          ))}
        </div>

        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-rojo font-bold px-10 py-4 rounded-xl hover:scale-105 transition-transform duration-200"
        >
          Pedir por WhatsApp ahora
        </a>
      </div>
    </section>
  )
}

export default CTABanner
