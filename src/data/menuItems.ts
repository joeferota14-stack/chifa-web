export interface MenuItem {
  id: number
  name: string
  desc: string
  price: string         // precio efectivo con 10% descuento
  priceOriginal: string // precio normal (tachado)
  category: string
  badge: string
}

export const menuItems: MenuItem[] = [

  // ── ESPECIALIDADES DE LA CASA ──────────────────────────────────────────
  { id: 1,  name: "Mixto con Lomo en Salsa de Anguila",  desc: "½ Chaulafán especial + ½ lomo en salsa de anguila.",                                        price: "$7.90",  priceOriginal: "$8.78",  category: "Especialidades",    badge: "⭐ Casa" },
  { id: 2,  name: "Mixto Especial",                       desc: "½ Chaulafán especial + ½ tallarín especial.",                                               price: "$7.90",  priceOriginal: "$8.78",  category: "Especialidades",    badge: "⭐ Casa" },
  { id: 3,  name: "Mixto con Chancho Agridulce",          desc: "½ Chaulafán especial + ½ chancho con agridulce.",                                           price: "$7.90",  priceOriginal: "$8.78",  category: "Especialidades",    badge: "⭐ Casa" },

  // ── CHAULAFÁN ──────────────────────────────────────────────────────────
  { id: 4,  name: "Chaulafán Especial",                   desc: "Chancho, pollo, camarón con salsa de soya. El clásico más pedido.",                         price: "$6.50",  priceOriginal: "$7.23",  category: "Chaulafán",         badge: "⭐ Más pedido" },
  { id: 5,  name: "Chaulafán de Chancho",                 desc: "Arroz frito con chancho y salsa de soya.",                                                  price: "$6.10",  priceOriginal: "$6.78",  category: "Chaulafán",         badge: "" },
  { id: 6,  name: "Chaulafán de Lomo de Res",             desc: "Arroz frito con lomo de res y salsa de soya.",                                              price: "$6.10",  priceOriginal: "$6.78",  category: "Chaulafán",         badge: "" },
  { id: 7,  name: "Chaulafán de Lomo de Res y Pollo",     desc: "Arroz frito con lomo de res y pollo, salsa de soya.",                                       price: "$6.10",  priceOriginal: "$6.78",  category: "Chaulafán",         badge: "" },
  { id: 8,  name: "Chaulafán de Pollo y Camarón",         desc: "Arroz frito con pollo y camarón, salsa de soya.",                                           price: "$7.10",  priceOriginal: "$7.89",  category: "Chaulafán",         badge: "" },
  { id: 9,  name: "Chaulafán de Chancho y Pollo",         desc: "Arroz frito con chancho y pollo, salsa de soya.",                                           price: "$6.10",  priceOriginal: "$6.78",  category: "Chaulafán",         badge: "" },
  { id: 10, name: "Chaulafán de Pollo",                   desc: "Arroz frito con pollo y salsa de soya.",                                                    price: "$6.10",  priceOriginal: "$6.78",  category: "Chaulafán",         badge: "" },
  { id: 11, name: "Chaulafán de Camarón",                 desc: "Arroz frito con camarón y salsa de soya.",                                                  price: "$7.80",  priceOriginal: "$8.67",  category: "Chaulafán",         badge: "" },
  { id: 12, name: "Chaulafán de Camarón Grande",          desc: "Porción grande de chaulafán de camarón con salsa de soya.",                                 price: "$10.20", priceOriginal: "$11.34", category: "Chaulafán",         badge: "🦐 Grande" },
  { id: 13, name: "Chaulafán Vegetariano",                desc: "Arroz frito con verduras y salsa de soya. Sin carne.",                                      price: "$6.10",  priceOriginal: "$6.78",  category: "Chaulafán",         badge: "🌿 Veggie" },

  // ── ARROZ (con tinte de achiote) ───────────────────────────────────────
  { id: 14, name: "Arroz con Mariscos",                   desc: "Calamar, camarón, pescado y concha con achiote.",                                           price: "$10.20", priceOriginal: "$11.34", category: "Arroz",             badge: "🌊 Mar" },
  { id: 15, name: "Arroz con Chancho",                    desc: "Arroz con achiote y chancho.",                                                              price: "$6.10",  priceOriginal: "$6.78",  category: "Arroz",             badge: "" },
  { id: 16, name: "Arroz con Lomo de Res",                desc: "Arroz con achiote y lomo de res.",                                                          price: "$6.10",  priceOriginal: "$6.78",  category: "Arroz",             badge: "" },
  { id: 17, name: "Arroz con Lomo de Res y Pollo",        desc: "Arroz con achiote, lomo de res y pollo.",                                                   price: "$6.10",  priceOriginal: "$6.78",  category: "Arroz",             badge: "" },
  { id: 18, name: "Arroz con Pollo y Camarón",            desc: "Arroz con achiote, pollo y camarón.",                                                       price: "$7.10",  priceOriginal: "$7.89",  category: "Arroz",             badge: "" },
  { id: 19, name: "Arroz con Chancho y Pollo",            desc: "Arroz con achiote, chancho y pollo.",                                                       price: "$6.10",  priceOriginal: "$6.78",  category: "Arroz",             badge: "" },
  { id: 20, name: "Arroz con Pollo",                      desc: "Arroz con achiote y pollo.",                                                                price: "$6.10",  priceOriginal: "$6.78",  category: "Arroz",             badge: "" },
  { id: 21, name: "Arroz con Camarón",                    desc: "Arroz con achiote y camarón.",                                                              price: "$7.80",  priceOriginal: "$8.67",  category: "Arroz",             badge: "" },
  { id: 22, name: "Arroz con Camarón Grande",             desc: "Porción grande de arroz con achiote y camarón.",                                            price: "$10.20", priceOriginal: "$11.34", category: "Arroz",             badge: "🦐 Grande" },

  // ── ENTRADAS ───────────────────────────────────────────────────────────
  { id: 23, name: "Wantán Frito Clásico",                 desc: "Wantán frito simple. Entrada clásica chifa.",                                               price: "$3.90",  priceOriginal: "$4.34",  category: "Entradas",          badge: "" },
  { id: 24, name: "Wantán Frito Especial",                desc: "Wantán frito especial relleno.",                                                            price: "$6.20",  priceOriginal: "$6.89",  category: "Entradas",          badge: "" },
  { id: 25, name: "Wantán Relleno de Camarón y Queso",    desc: "Wantán relleno de camarón y queso, frito.",                                                 price: "$6.20",  priceOriginal: "$6.89",  category: "Entradas",          badge: "🦐 Especial" },
  { id: 26, name: "Kam Lú Wantán",                        desc: "Salsa agridulce con pollo, camarón, lomo, chancho y hoja de wantán.",                       price: "$6.50",  priceOriginal: "$7.23",  category: "Entradas",          badge: "🔥 Clásico" },
  { id: 27, name: "Rollo Primavera",                      desc: "Rollo primavera frito relleno de verduras y carne.",                                        price: "$7.00",  priceOriginal: "$7.78",  category: "Entradas",          badge: "" },
  { id: 28, name: "Calamar Crocante con Salsa de Anguila",desc: "Calamar crocante frito acompañado de salsa de anguila.",                                    price: "$9.80",  priceOriginal: "$10.89", category: "Entradas",          badge: "🦀 Premium" },
  { id: 29, name: "Porción de Papas Fritas",              desc: "Porción de papas fritas crujientes.",                                                       price: "$3.20",  priceOriginal: "$3.56",  category: "Entradas",          badge: "" },
  { id: 30, name: "Churro Wantán en Miel",                desc: "Churros de masa wantán bañados en miel. Dulce y crocante.",                                 price: "$4.40",  priceOriginal: "$4.89",  category: "Entradas",          badge: "🍯 Dulce" },

  // ── PLANCHAS ───────────────────────────────────────────────────────────
  { id: 31, name: "Chopsuey a la Plancha",                desc: "Pollo, lomo, camarón, pimiento, cebollas y legumbres. Con papas fritas.",                   price: "$8.70",  priceOriginal: "$9.67",  category: "Planchas",          badge: "🔥 Popular" },
  { id: 32, name: "Pollo o Lomo a la Plancha con Papa",   desc: "Pollo o lomo a la plancha acompañado de papas fritas.",                                     price: "$8.40",  priceOriginal: "$9.34",  category: "Planchas",          badge: "" },
  { id: 33, name: "Plancha con Agridulce y Papa",         desc: "Pollo o lomo a la plancha en salsa agridulce con papas fritas.",                            price: "$8.60",  priceOriginal: "$9.56",  category: "Planchas",          badge: "" },
  { id: 34, name: "Plancha con Champiñones y Papa",       desc: "Pollo o lomo a la plancha con champiñones y papas fritas.",                                 price: "$9.00",  priceOriginal: "$10.00", category: "Planchas",          badge: "" },
  { id: 35, name: "Camarón a la Plancha con Papa",        desc: "Camarón a la plancha acompañado de papas fritas.",                                          price: "$10.20", priceOriginal: "$11.34", category: "Planchas",          badge: "" },
  { id: 36, name: "Camarón Plancha Agridulce y Papa",     desc: "Camarón a la plancha en salsa agridulce con papas fritas.",                                 price: "$10.40", priceOriginal: "$11.56", category: "Planchas",          badge: "" },
  { id: 37, name: "Camarón Plancha con Champiñones",      desc: "Camarón a la plancha con champiñones y papas fritas.",                                      price: "$11.40", priceOriginal: "$12.67", category: "Planchas",          badge: "" },
  { id: 38, name: "Mariscos a la Plancha",                desc: "Camarón, calamar, pescado y concha a la plancha. Con papas fritas.",                        price: "$11.40", priceOriginal: "$12.67", category: "Planchas",          badge: "🌊 Mar" },
  { id: 39, name: "Tallarín Taypan",                      desc: "Pollo, lomo, chancho, huevo, pimiento, cebolla, champiñón y tousi con fideo a la plancha.", price: "$8.90",  priceOriginal: "$9.89",  category: "Planchas",          badge: "🔥 Clásico" },

  // ── TALLARINES ─────────────────────────────────────────────────────────
  { id: 40, name: "Tallarín Especial",                    desc: "Pollo, lomo, camarón salteado con verduras y fideo.",                                       price: "$7.90",  priceOriginal: "$8.78",  category: "Tallarines",        badge: "⭐ Más pedido" },
  { id: 41, name: "Tallarín Agridulce",                   desc: "Pollo, lomo, camarón y piña en agridulce con fideo. (Crocante-Frito)",                      price: "$7.90",  priceOriginal: "$8.78",  category: "Tallarines",        badge: "" },
  { id: 42, name: "Tallarín Mariscos",                    desc: "Pescado, camarón, calamar y concha salteado con legumbres y fideo.",                        price: "$10.20", priceOriginal: "$11.34", category: "Tallarines",        badge: "🌊 Mar" },
  { id: 43, name: "Tallarín Cantonés",                    desc: "Pollo, lomo, camarón con verduras y fideo frito.",                                          price: "$7.90",  priceOriginal: "$8.78",  category: "Tallarines",        badge: "" },
  { id: 44, name: "Tallarín de Lomo con Legumbres",       desc: "Lomo salteado con legumbres y fideo.",                                                      price: "$7.90",  priceOriginal: "$8.78",  category: "Tallarines",        badge: "" },
  { id: 45, name: "Tallarín Lomo con Papa Frita",         desc: "Lomo salteado con papas fritas y fideo.",                                                   price: "$7.90",  priceOriginal: "$8.78",  category: "Tallarines",        badge: "" },
  { id: 46, name: "Tallarín de Chancho con Legumbres",    desc: "Chancho asado salteado con legumbres y fideo.",                                             price: "$7.90",  priceOriginal: "$8.78",  category: "Tallarines",        badge: "" },
  { id: 47, name: "Tallarín Chancho con Papa Frita",      desc: "Chancho salteado con papas fritas y fideo.",                                                price: "$7.90",  priceOriginal: "$8.78",  category: "Tallarines",        badge: "" },
  { id: 48, name: "Tallarín de Pollo con Legumbres",      desc: "Pollo salteado con legumbres y fideo.",                                                     price: "$7.90",  priceOriginal: "$8.78",  category: "Tallarines",        badge: "" },
  { id: 49, name: "Tallarín Pollo con Papa Frita",        desc: "Pollo salteado con papas fritas y fideo.",                                                  price: "$7.90",  priceOriginal: "$8.78",  category: "Tallarines",        badge: "" },
  { id: 50, name: "Tallarín de Camarón con Legumbres",    desc: "Camarón salteado con legumbres y fideo.",                                                   price: "$10.20", priceOriginal: "$11.34", category: "Tallarines",        badge: "" },
  { id: 51, name: "Tallarín Camarón con Papa Frita",      desc: "Camarón salteado con papas fritas y fideo.",                                                price: "$10.20", priceOriginal: "$11.34", category: "Tallarines",        badge: "" },
  { id: 52, name: "Tallarín Vegetariano",                 desc: "Nabo, zanahoria, pimiento, cebolla paiteña, apio y champiñones con fideo.",                 price: "$6.10",  priceOriginal: "$6.78",  category: "Tallarines",        badge: "🌿 Veggie" },

  // ── CORVINAS ───────────────────────────────────────────────────────────
  { id: 53, name: "Corvina Frita con Salsa de Cangrejo",  desc: "Corvina frita acompañada de arroz o papas.",                                                price: "$12.90", priceOriginal: "$14.34", category: "Corvinas",          badge: "🦀 Premium" },
  { id: 54, name: "Corvina Frita con Papas",              desc: "Corvina frita con arroz, papas y ensalada.",                                                price: "$12.00", priceOriginal: "$13.34", category: "Corvinas",          badge: "" },
  { id: 55, name: "Corvina con Champiñones y Verduras",   desc: "Corvina salteada con champiñones y verduras. Con arroz blanco.",                            price: "$11.40", priceOriginal: "$12.67", category: "Corvinas",          badge: "" },
  { id: 56, name: "Corvina Salteada con Agridulce",       desc: "Corvina salteada en salsa agridulce. Con arroz blanco.",                                    price: "$10.20", priceOriginal: "$11.34", category: "Corvinas",          badge: "" },
  { id: 57, name: "Corvina Salteada con Legumbres",       desc: "Corvina salteada con legumbres. Con arroz blanco.",                                         price: "$10.20", priceOriginal: "$11.34", category: "Corvinas",          badge: "" },

  // ── CHANCHO ────────────────────────────────────────────────────────────
  { id: 58, name: "Chancho con Salsa Agridulce",          desc: "Chancho asado con piña, pimiento, cebolla paiteña, zanahoria y arroz.",                     price: "$7.90",  priceOriginal: "$8.78",  category: "Chancho",           badge: "" },
  { id: 59, name: "Chancho Salteado con Legumbres",       desc: "Chancho asado salteado con legumbres. Con arroz blanco.",                                   price: "$7.90",  priceOriginal: "$8.78",  category: "Chancho",           badge: "" },
  { id: 60, name: "Chuleta con Salsa de Champiñón",       desc: "Chuleta asada con salsa de champiñón, arroz, papas fritas y ensalada.",                     price: "$9.00",  priceOriginal: "$10.00", category: "Chancho",           badge: "" },

  // ── LOMO ───────────────────────────────────────────────────────────────
  { id: 61, name: "Lomo Salteado con Legumbres",          desc: "Lomo salteado con legumbres. Con arroz blanco.",                                            price: "$7.90",  priceOriginal: "$8.78",  category: "Lomo",              badge: "" },
  { id: 62, name: "Lomo Salteado con Papas Fritas",       desc: "Lomo salteado con papas fritas y arroz blanco.",                                            price: "$7.90",  priceOriginal: "$8.78",  category: "Lomo",              badge: "" },
  { id: 63, name: "Lomo en Salsa de Anguila y Ajonjolí",  desc: "Lomo salteado en salsa de anguila y ajonjolí. Con arroz blanco.",                           price: "$7.90",  priceOriginal: "$8.78",  category: "Lomo",              badge: "🔥 Clásico" },
  { id: 64, name: "Lomo Agridulce Crocante",              desc: "Lomo crocante-frito en salsa agridulce. Con arroz blanco.",                                 price: "$7.90",  priceOriginal: "$8.78",  category: "Lomo",              badge: "" },

  // ── CAMARONES ──────────────────────────────────────────────────────────
  { id: 65, name: "Camarón Picante",                      desc: "Camarón con cebolla blanca y ají al frito. Con arroz.",                                     price: "$10.90", priceOriginal: "$12.12", category: "Camarones",         badge: "🌶️ Picante" },
  { id: 66, name: "Camarón Salteado con Agridulce",       desc: "Camarón salteado en salsa agridulce. Con arroz blanco.",                                    price: "$10.90", priceOriginal: "$12.12", category: "Camarones",         badge: "" },
  { id: 67, name: "Camarón Frito con Salsa de Cangrejo",  desc: "Camarón frito con salsa de cangrejo. Con arroz o papas fritas.",                            price: "$11.20", priceOriginal: "$12.45", category: "Camarones",         badge: "🦀 Especial" },
  { id: 68, name: "Camarón Salteado con Legumbres",       desc: "Camarón salteado con legumbres. Con arroz blanco.",                                         price: "$10.90", priceOriginal: "$12.12", category: "Camarones",         badge: "" },
  { id: 69, name: "Camarón Salteado con Papas Fritas",    desc: "Camarón salteado con papas fritas y arroz blanco.",                                         price: "$10.90", priceOriginal: "$12.12", category: "Camarones",         badge: "" },

  // ── PLATOS ESPECIALES ──────────────────────────────────────────────────
  { id: 70, name: "Camarón a la Olla",                    desc: "Camarón con champiñones, pimientos, cebolla salteado con tousi y arroz.",                   price: "$10.90", priceOriginal: "$12.12", category: "Platos Especiales", badge: "🍲 Olla" },
  { id: 71, name: "Pollo a la Olla",                      desc: "Pollo con champiñones, pimientos, cebolla salteado con tousi y arroz.",                     price: "$8.90",  priceOriginal: "$9.89",  category: "Platos Especiales", badge: "🍲 Olla" },
  { id: 72, name: "Lomo a la Olla",                       desc: "Lomo con champiñones, pimientos, cebolla salteado con tousi y arroz.",                      price: "$8.90",  priceOriginal: "$9.89",  category: "Platos Especiales", badge: "🍲 Olla" },
  { id: 73, name: "Chopsuey a la Olla",                   desc: "Camarón, pollo, lomo, champiñones, pimientos, cebolla salteado con tousi y arroz.",         price: "$8.90",  priceOriginal: "$9.89",  category: "Platos Especiales", badge: "🍲 Olla" },
  { id: 74, name: "Camarón, Durazno y Ajonjolí",          desc: "Camarón con durazno, ajonjolí, cebolla, pimiento y salsa agridulce. Con arroz.",            price: "$10.90", priceOriginal: "$12.12", category: "Platos Especiales", badge: "✨ Especial" },
  { id: 75, name: "Pollo, Durazno y Ajonjolí",            desc: "Pollo frito con durazno, ajonjolí, cebolla, pimiento y salsa agridulce. Con arroz.",        price: "$8.90",  priceOriginal: "$9.89",  category: "Platos Especiales", badge: "✨ Especial" },
  { id: 76, name: "Calamar con Espárragos y Tousi",       desc: "Calamar con pimiento, cebolla, espárragos, zanahoria, apio y tousi. Con arroz.",             price: "$11.90", priceOriginal: "$13.23", category: "Platos Especiales", badge: "🌊 Mar" },
  { id: 77, name: "Camarón con Espárragos y Tousi",       desc: "Camarón con pimiento, cebolla, espárragos, zanahoria, apio y tousi. Con arroz.",             price: "$11.90", priceOriginal: "$13.23", category: "Platos Especiales", badge: "🌊 Mar" },
  { id: 78, name: "Gran Chopsuey",                        desc: "Pollo, lomo, camarón salteado con legumbres.",                                              price: "$7.90",  priceOriginal: "$8.78",  category: "Platos Especiales", badge: "" },

  // ── PLATO INFANTIL ─────────────────────────────────────────────────────
  { id: 79, name: "Chicharrón de Pollo + Limonada",       desc: "Trozo de pollo frito con papas fritas y vinagreta de limón. Incluye limonada.",             price: "$5.70",  priceOriginal: "$6.34",  category: "Plato Infantil",    badge: "👶 Kids" },

  // ── BEBIDAS ────────────────────────────────────────────────────────────
  { id: 80, name: "Cola",                                 desc: "Bebida gaseosa personal.",                                                                  price: "$1.00",  priceOriginal: "$1.12",  category: "Bebidas",           badge: "" },
  { id: 81, name: "Cola 2 Litros",                        desc: "Gaseosa familiar de 2 litros.",                                                             price: "$2.20",  priceOriginal: "$2.45",  category: "Bebidas",           badge: "" },
  { id: 82, name: "Cola 3 Litros",                        desc: "Gaseosa familiar de 3 litros.",                                                             price: "$4.10",  priceOriginal: "$4.56",  category: "Bebidas",           badge: "" },
  { id: 83, name: "Fuze Tea 1.5 Lt",                      desc: "Té helado Fuze Tea botella de 1.5 litros.",                                                 price: "$2.90",  priceOriginal: "$3.23",  category: "Bebidas",           badge: "" },
  { id: 84, name: "Fuze Tea 500 ml",                      desc: "Té helado Fuze Tea botella personal 500 ml.",                                               price: "$1.50",  priceOriginal: "$1.67",  category: "Bebidas",           badge: "" },
  { id: 85, name: "Jugo de Naranja o Mora",               desc: "Jugo natural de naranja o mora.",                                                           price: "$2.00",  priceOriginal: "$2.23",  category: "Bebidas",           badge: "🌿 Natural" },
  { id: 86, name: "Limonada",                             desc: "Limonada natural.",                                                                         price: "$1.50",  priceOriginal: "$1.75",  category: "Bebidas",           badge: "" },
  { id: 87, name: "Jarra de Naranja o Mora",              desc: "Jarra de jugo natural de naranja o mora.",                                                  price: "$5.50",  priceOriginal: "$6.12",  category: "Bebidas",           badge: "" },
  { id: 88, name: "Jarra de Limonada",                    desc: "Jarra de limonada natural.",                                                                price: "$3.80",  priceOriginal: "$4.22",  category: "Bebidas",           badge: "" },
  { id: 89, name: "Cerveza",                              desc: "Cerveza fría.",                                                                             price: "$1.70",  priceOriginal: "$1.89",  category: "Bebidas",           badge: "" },
  { id: 90, name: "Agua Sin Gas",                         desc: "Agua mineral sin gas.",                                                                     price: "$0.90",  priceOriginal: "$1.00",  category: "Bebidas",           badge: "" },
  { id: 91, name: "Agua con Gas",                         desc: "Agua mineral con gas.",                                                                     price: "$0.90",  priceOriginal: "$1.00",  category: "Bebidas",           badge: "" },
]

export const categories = [
  "Todos",
  "Especialidades",
  "Chaulafán",
  "Arroz",
  "Entradas",
  "Planchas",
  "Tallarines",
  "Corvinas",
  "Chancho",
  "Lomo",
  "Camarones",
  "Platos Especiales",
  "Plato Infantil",
  "Bebidas",
]
