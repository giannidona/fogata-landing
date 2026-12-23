// Los 36 edificios de la app (BuildingCatalog.swift) y sus reglas (GameRules.swift).
export type Tarjeta = "techo" | "comida" | "explorar" | "oficios" | "encuentro";
export const TARJETAS: Tarjeta[] = ["techo", "comida", "explorar", "oficios", "encuentro"];
export type Edificio = { id: string; es: string; en: string; t: Tarjeta; /** 0 común, 1 poco común, 2 raro, 3 legendario */ r: 0 | 1 | 2 | 3 };
const e = (id: string, es: string, en: string, t: Tarjeta, r: Edificio["r"]): Edificio => ({ id, es, en, t, r });
export const EDIFICIOS: Edificio[] = [
  e("choza", "Choza", "Hut", "techo", 0), e("casita", "Casita", "Cottage", "techo", 0), e("casa_2_pisos", "Casa de 2 pisos", "Two-story house", "techo", 0), e("casona", "Casona", "Manor", "techo", 0),
  e("casa_con_huerto", "Casa con huerto", "House with a garden", "techo", 1), e("cabana_troncos", "Cabaña de troncos", "Log cabin", "techo", 1), e("casa_del_arbol", "Casa del árbol", "Treehouse", "techo", 2), e("torre_relojero", "Torre del relojero", "Clockmaker’s tower", "techo", 3),
  e("huerta", "Huerta", "Vegetable garden", "comida", 0), e("campo_trigo", "Campo de trigo", "Wheat field", "comida", 0), e("granero", "Granero", "Barn", "comida", 0), e("molino_agua", "Molino de agua", "Watermill", "comida", 0),
  e("gallinero", "Gallinero", "Chicken coop", "comida", 1), e("colmenar", "Colmenar", "Beehives", "comida", 1), e("vinedo", "Viñedo", "Vineyard", "comida", 2), e("molino_viento", "Molino de viento gigante", "Giant windmill", "comida", 3),
  e("sendero_cartel", "Sendero y cartel", "Trail and signpost", "explorar", 0), e("tramo_rio", "Tramo de río", "River bend", "explorar", 0), e("bosquecito", "Bosquecito", "Little forest", "explorar", 0), e("colina_mirador", "Colina con mirador", "Lookout hill", "explorar", 0),
  e("puente_piedra", "Puente de piedra", "Stone bridge", "explorar", 1), e("pozo_deseos", "Pozo de los deseos", "Wishing well", "explorar", 1), e("ruinas_antiguas", "Ruinas antiguas", "Ancient ruins", "explorar", 2), e("faro_lago", "Faro en el lago", "Lighthouse on the lake", "explorar", 3),
  e("lenera", "Leñera", "Woodshed", "oficios", 0), e("carpinteria", "Carpintería", "Carpenter’s shop", "oficios", 0), e("herreria", "Herrería", "Blacksmith", "oficios", 0), e("mercado", "Mercado", "Market", "oficios", 0),
  e("taller_ceramica", "Taller de cerámica", "Pottery studio", "oficios", 1), e("observatorio", "Observatorio", "Observatory", "oficios", 2),
  e("banco_farol", "Banco y farol", "Bench and lamp", "encuentro", 0), e("fuente", "Fuente", "Fountain", "encuentro", 0), e("plaza", "Plaza", "Plaza", "encuentro", 0), e("campanario", "Campanario", "Bell tower", "encuentro", 0),
  e("kiosco_musica", "Kiosco de música", "Bandstand", "encuentro", 1), e("jardin_flores", "Jardín de flores", "Flower garden", "encuentro", 2),
];
export const edificio = (id: string) => EDIFICIOS.find((x) => x.id === id)!;
/** La app habla español e inglés: en los demás idiomas los nombres van como aparecen en ella. */
export const nombre = (x: Edificio, l: string) => (l === "es" ? x.es : x.en);

/** Tamaño de la obra según los minutos, con su probabilidad de rareza y cuánta gente se suma. */
export const TAMANOS = [
  { hasta: 24, odds: [85, 13, 2, 0], gente: 1, id: "choza" },
  { hasta: 49, odds: [70, 23, 6, 1], gente: 2, id: "casita" },
  { hasta: 89, odds: [55, 30, 12, 3], gente: 4, id: "casa_2_pisos" },
  { hasta: 180, odds: [40, 35, 19, 6], gente: 6, id: "casona" },
];
export const tamano = (min: number) => TAMANOS.findIndex((t) => min <= t.hasta);
export const METODOS: [string, number][] = [["Pomodoro 25/5", 25], ["Pomodoro 50/10", 50], ["52/17", 52], ["Animedoro 50/20", 50], ["Ultradian 90/20", 90], ["112/26", 112]];
