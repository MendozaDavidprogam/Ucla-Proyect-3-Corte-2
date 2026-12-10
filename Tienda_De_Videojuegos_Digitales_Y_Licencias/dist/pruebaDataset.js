import mJuego from "./models/mJuego.js";
import mMonedas from "./models/mMonedas.js";
import mTienda from "./models/mTienda.js";
const j1 = new mJuego({
    id: "G10",
    nombre: "Star Odyssey",
    precioBase: 60,
    gamePass: true,
    edicionDeluxe: true,
});
const m1 = new mMonedas({
    id: "M10",
    nombre: "1000 Gems",
    precioBase: 20,
});
const j2 = new mJuego({
    id: "G11",
    nombre: "Racing Pro",
    precioBase: 40,
    gamePass: false,
    edicionDeluxe: true,
});
const m2 = new mMonedas({
    id: "M11",
    nombre: "5000 Coins",
    precioBase: 40,
});
const j3 = new mJuego({
    id: "G12",
    nombre: "Pixel Quest",
    precioBase: 25,
    gamePass: true,
    edicionDeluxe: false,
});
const tienda = new mTienda();
tienda.procesarItem(j1);
tienda.procesarItem(m1);
tienda.procesarItem(j2);
tienda.procesarItem(m2);
tienda.procesarItem(j3);
export const lineas = [
    j1.reportar(),
    m1.reportar(),
    j2.reportar(),
    m2.reportar(),
    j3.reportar(),
    `Total facturado en tienda: $${tienda.totalFacturado().toFixed(2)}`,
    `Total en créditos de bono otorgados: $${tienda.totalBonos().toFixed(2)}`,
    `Espacio total reservado en la nube: ${tienda.totalNube().toFixed(1)} GB`,
];
lineas.forEach((linea) => console.log(linea));
const salida = typeof document !== "undefined" ? document.getElementById("salida") : null;
if (salida) {
    salida.textContent = lineas.join("\n");
}
//# sourceMappingURL=pruebaDataset.js.map