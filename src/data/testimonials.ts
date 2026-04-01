export interface Testimonial {
  name: string
  city: string
  rating: number
  service: string
  quote: string
}

export const testimonials: Testimonial[] = [
  { name: "Carlos R.",      city: "Quito Norte", rating: 5, service: "Chaulafan Especial",    quote: "El mejor chifa de Quito. Somos clientes por más de quince años y la calidad nunca baja. Porciones enormes y sabor inigualable." },
  { name: "Lorena I.",      city: "Carcelén",    rating: 5, service: "Menú familiar",          quote: "Muy buen lugar para compartir en familia. Buena calidad de comida y atención excelente. Lo recomiendo siempre." },
  { name: "Jery V.",        city: "Quito",       rating: 5, service: "Tallarín Tausi",         quote: "El mejor chifa de todo Quito, comprobado. Comida fresca, bien cocinada y sobre todo porciones enormes." },
  { name: "María José M.",  city: "Quito Norte", rating: 5, service: "Pollo Agridulce",        quote: "Excelente servicio y la comida muy sabrosa. Súper recomendado para quienes quieren sabor oriental de verdad." },
  { name: "David P.",       city: "Quito",       rating: 5, service: "Chaulafan de Camarones", quote: "Gran variedad, buenas porciones y la comida es espectacular. Sin duda uno de los mejores para comer chaulafan." },
  { name: "Angie M.",       city: "Quito",       rating: 5, service: "Delivery",               quote: "El pedido llegó completo y a tiempo. La sopa wantán estaba perfecta, calientita y bien condimentada." },
  { name: "Maximiliano B.", city: "Quito",       rating: 4, service: "Combinado Especial",     quote: "Los platos son enormes. Vale la pena esperar. Volvería sin dudarlo cuando esté por el sector." },
  { name: "Darwin R.",      city: "Quito Norte", rating: 5, service: "Chaulafan Especial",     quote: "El mejor chaulafan de Quito. Sabor, cantidad y precio justo. Ya no busco otro chifa." },
  { name: "Inés A.",        city: "Quito",       rating: 5, service: "Varios platos",          quote: "Llegamos con grupo grande y nos atendieron muy bien. Todos los platos llegaron calientes y abundantes." },
]
