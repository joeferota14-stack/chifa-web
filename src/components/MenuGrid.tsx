import { useState } from 'react'
import { menuItems, categories, type MenuItem } from '../data/menuItems'

const categoryEmoji: Record<string, string> = {
  Especialidades:    '⭐',
  'Chaulafán':       '🍚',
  Arroz:             '🍚',
  Entradas:          '🥟',
  Planchas:          '🍳',
  Tallarines:        '🍜',
  Corvinas:          '🐟',
  Chancho:           '🥩',
  Lomo:              '🥩',
  Camarones:         '🦐',
  'Platos Especiales': '🍲',
  'Plato Infantil':  '👶',
  Bebidas:           '🥤',
}

const categoryGradient: Record<string, string> = {
  Especialidades:    'from-amber-900 to-amber-700',
  'Chaulafán':       'from-yellow-900 to-yellow-700',
  Arroz:             'from-yellow-800 to-amber-600',
  Entradas:          'from-green-900 to-green-700',
  Planchas:          'from-orange-900 to-orange-700',
  Tallarines:        'from-yellow-900 to-orange-700',
  Corvinas:          'from-blue-900 to-blue-700',
  Chancho:           'from-red-900 to-red-700',
  Lomo:              'from-rose-900 to-rose-700',
  Camarones:         'from-pink-900 to-pink-700',
  'Platos Especiales': 'from-purple-900 to-purple-700',
  'Plato Infantil':  'from-sky-900 to-sky-700',
  Bebidas:           'from-teal-900 to-teal-700',
}

const WA_BASE = 'https://wa.me/593224740050?text='

const MenuCard = ({ item }: { item: MenuItem }) => {
  const emoji    = categoryEmoji[item.category]   ?? '🍽️'
  const gradient = categoryGradient[item.category] ?? 'from-gray-800 to-gray-600'
  const waMsg    = encodeURIComponent(`Hola, quiero pedir: ${item.name} (${item.price})`)

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md hover:border-red-100 transition-all duration-200 group">
      {/* Imagen placeholder */}
      <div className={`relative h-44 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        <span className="text-6xl opacity-70 group-hover:scale-110 transition-transform duration-200">
          {emoji}
        </span>
        <span className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
          {item.category}
        </span>
        {item.badge && (
          <span className="absolute top-3 right-3 bg-dorado text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {item.badge}
          </span>
        )}
      </div>

      {/* Contenido */}
      <div className="p-5">
        <h3 className="font-bold text-grafito text-[16px] mb-1.5">{item.name}</h3>
        <p className="text-gris text-sm leading-relaxed mb-4 line-clamp-2">{item.desc}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-1">
            <span className="line-through text-gray-400 text-sm">{item.priceOriginal}</span>
            <span className="text-rojo font-bold text-xl ml-1">{item.price}</span>
          </div>
          <a
            href={`${WA_BASE}${waMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#1fba58] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors duration-150"
          >
            Pedir
          </a>
        </div>
      </div>
    </div>
  )
}

const MenuGrid = () => {
  const [activeFilter, setActiveFilter] = useState('Todos')
  const filtered = activeFilter === 'Todos'
    ? menuItems
    : menuItems.filter(item => item.category === activeFilter)

  return (
    <section className="bg-white py-20 px-6" id="menu">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-4">
          <p className="text-rojo text-xs font-semibold uppercase tracking-widest mb-2">Lo que más piden</p>
          <h2 className="text-4xl font-bold text-negro">Nuestro Menú</h2>
          <p className="text-gris mt-3 text-base max-w-xl mx-auto">
            Preparado al momento, con ingredientes frescos y la sazón que nos distingue.
          </p>
        </div>

        {/* Filtros con scroll horizontal en mobile */}
        <div className="mt-8 mb-12 -mx-6 px-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap flex-shrink-0 ${
                  activeFilter === cat
                    ? 'bg-rojo text-white'
                    : 'bg-crema text-grafito hover:bg-red-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default MenuGrid
