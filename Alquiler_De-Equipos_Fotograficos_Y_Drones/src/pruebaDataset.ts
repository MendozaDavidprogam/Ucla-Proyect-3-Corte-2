import { mAccesorioEstandar } from "./models/mAccesorioEstandar.js";
import { mCamara } from "./models/mCamara.js";
import { mDron } from "./models/mDron.js";
import { mColectivoAudiovisual } from "./models/mColectivoAudiovisual.js";
import { mPrestamoEquipo } from "./models/mPrestamoEquipo.js";

const e1: mAccesorioEstandar = new mAccesorioEstandar("EQ10", 3);
const e2: mCamara = new mCamara("EQ11", 2, false);
const e3: mDron = new mDron("EQ12", 2, true);
const e4: mCamara = new mCamara("EQ13", 3, true);
const e5: mDron = new mDron("EQ14", 2, false);

const alquileres: mColectivoAudiovisual = new mColectivoAudiovisual();

alquileres.procesarContrato(e1);
alquileres.procesarContrato(e2);
alquileres.procesarContrato(e3);
alquileres.procesarContrato(e4);
alquileres.procesarContrato(e5);

const detalle = (c: mPrestamoEquipo): string =>
  `${c.codigo} -> Alquiler: $${c.montoAlquiler().toFixed(2)} | Depósito: $${c.depositoGarantia().toFixed(2)}`;

export const lineas: string[] = [
  detalle(e1),
  detalle(e2),
  detalle(e3),
  detalle(e4),
  detalle(e5),
  `Ingreso total por alquileres: $${alquileres.totalIngresoAlquiler().toFixed(2)}`,
  `Total en depósitos de garantía: $${alquileres.totalDepositosGarantia().toFixed(2)}`,
  `Promedio de días de alquiler: ${alquileres.promedioDiasAlquiler().toFixed(2)} días`,
];

lineas.forEach((linea) => console.log(linea));
