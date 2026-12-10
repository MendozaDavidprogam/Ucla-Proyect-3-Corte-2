import mJuego from "./models/mJuego.js";
import mMonedas from "./models/mMonedas.js";
import mTienda from "./models/mTienda.js";
import mItem from "./models/mItem.js";

function procesar(items: mItem[]): string[] {
  const tienda: mTienda = new mTienda();
  items.forEach((i) => tienda.procesarItem(i));
  return [
    ...items.map((i) => i.reportar()),
    `Total recaudado por seguro digital: $${tienda.totalSeguros().toFixed(2)}`,
    `Total facturado en tienda: $${tienda.totalFacturado().toFixed(2)}`,
    `Total en créditos de bono otorgados: $${tienda.totalBonos().toFixed(2)}`,
    `Espacio total reservado en la nube: ${tienda.totalNube().toFixed(1)} GB`,
  ];
}

const i1: mJuego = new mJuego({ id: "G01", nombre: "Elden Shadow", precioBase: 50, gamePass: true, edicionDeluxe: true });
const i2: mMonedas = new mMonedas({ id: "M01", nombre: "2800 V-Bucks", precioBase: 25 });
const i3: mJuego = new mJuego({ id: "G02", nombre: "Cyber Drift", precioBase: 30, gamePass: false, edicionDeluxe: false });
const i4: mMonedas = new mMonedas({ id: "M02", nombre: "500 Riot Points", precioBase: 10 });
export const lineasA: string[] = procesar([i1, i2, i3, i4]);

const j1: mJuego = new mJuego({ id: "G10", nombre: "Star Odyssey", precioBase: 60, gamePass: true, edicionDeluxe: true });
const j2: mMonedas = new mMonedas({ id: "M10", nombre: "1000 Gems", precioBase: 20 });
const j3: mJuego = new mJuego({ id: "G11", nombre: "Racing Pro", precioBase: 40, gamePass: false, edicionDeluxe: true });
const j4: mMonedas = new mMonedas({ id: "M11", nombre: "5000 Coins", precioBase: 40 });
const j5: mJuego = new mJuego({ id: "G12", nombre: "Pixel Quest", precioBase: 25, gamePass: true, edicionDeluxe: false });
export const lineasB: string[] = procesar([j1, j2, j3, j4, j5]);

console.log("--- Dataset A ---");
lineasA.forEach((l) => console.log(l));
console.log("--- Dataset B ---");
lineasB.forEach((l) => console.log(l));
