import { mAccesorioEstandar } from "./models/mAccesorioEstandar.js";
import { mCamara } from "./models/mCamara.js";
import { mDron } from "./models/mDron.js";
import { mColectivoAudiovisual } from "./models/mColectivoAudiovisual.js";
const detalle = (c) => `${c.codigo} -> Alquiler: $${c.montoAlquiler().toFixed(2)} | Depósito (${Math.round(c.porcentajeDeposito() * 100)}%): $${c.depositoGarantia().toFixed(2)}`;
function procesar(contratos) {
    const alquileres = new mColectivoAudiovisual();
    contratos.forEach((c) => alquileres.procesarContrato(c));
    return [
        ...contratos.map(detalle),
        `Ingreso total por alquileres: $${alquileres.totalIngresoAlquiler().toFixed(2)}`,
        `Total en depósitos de garantía: $${alquileres.totalDepositosGarantia().toFixed(2)}`,
        `Promedio de días de alquiler: ${alquileres.promedioDiasAlquiler().toFixed(2)} días`,
    ];
}
const a1 = new mCamara("EQ1", 2, true);
const a2 = new mDron("EQ2", 3, true);
const a3 = new mAccesorioEstandar("EQ3", 2);
const a4 = new mDron("EQ4", 1, false);
export const lineasA = procesar([a1, a2, a3, a4]);
const b1 = new mAccesorioEstandar("EQ10", 3);
const b2 = new mCamara("EQ11", 2, false);
const b3 = new mDron("EQ12", 2, true);
const b4 = new mCamara("EQ13", 3, true);
const b5 = new mDron("EQ14", 2, false);
export const lineasB = procesar([b1, b2, b3, b4, b5]);
console.log("--- Dataset A ---");
lineasA.forEach((l) => console.log(l));
console.log("--- Dataset B ---");
lineasB.forEach((l) => console.log(l));
//# sourceMappingURL=pruebaDataset.js.map