import { useState } from 'react'
import { menuItems, categories, type MenuItem } from '../data/menuItems'

const categoryImages: Record<string, string> = {
  'Especialidades':    'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80',
  'Chaulafán':         'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80',
  'Arroz':             'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80',
  'Entradas':          'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80',
  'Planchas':          'https://images.unsplash.com/photo-1544025162-d76538485fa5?w=400&q=80',
  'Tallarines':        'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80',
  'Corvinas':          'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80',
  'Chancho':           'https://images.unsplash.com/photo-1544025162-d76538485fa5?w=400&q=80',
  'Lomo':              'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&q=80',
  'Camarones':         'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&q=80',
  'Platos Especiales': 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&q=80',
  'Plato Infantil':    'https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&q=80',
  'Bebidas':           'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80',
}

const WA_BASE = 'https://wa.me/593224740050?text='

const MenuCard = ({ item }: { item: MenuItem }) => {
  const waMsg = encodeURIComponent(`Hola, quiero pedir: ${item.name} (${item.price})`)

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md hover:border-red-100 transition-all duration-200 group">
      <div className="relative h-48 overflow-hidden rounded-t-2xl">
        <img
          src={categoryImages[item.category] ?? categoryImages['Especialidades']}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&q=80'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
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
