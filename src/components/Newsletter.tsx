import { useState } from 'react'
import { CheckCircle, Mail } from 'lucide-react'

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <section className="bg-negro py-20 px-6 text-center">
      <div className="max-w-xl mx-auto">
        <div className="flex justify-center mb-5">
          <Mail size={40} color="#C0392B" />
        </div>

        <h2 className="text-4xl font-bold text-white mb-3">
          Recibe nuestros especiales del mes
        </h2>
        <p className="text-slate-400 text-base">
          Suscríbete y entérate de promociones y platos nuevos. Sin spam, solo chifa.
        </p>

        {submitted ? (
          <div className="flex flex-col items-center gap-3 mt-8 animate-fadeInUp">
            <CheckCircle size={40} color="#22c55e" />
            <p className="text-white text-base font-medium">
              ¡Gracias! Te avisaremos con las próximas promociones.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8">
            <div className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-xl px-4 py-3 focus:outline-none focus:border-rojo"
              />
              <button
                type="submit"
                className="bg-rojo hover:bg-rojo-dark text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-150 whitespace-nowrap"
              >
                Suscribirme
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              No compartimos tu correo. Puedes darte de baja cuando quieras.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}

export default Newsletter
