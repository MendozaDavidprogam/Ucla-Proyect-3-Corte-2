import mServicio from "./models/mServicio.js";
import { mGrabacionVideo } from "./models/mGrabacionVideo.js";
import { mProduccionMusical } from "./models/mProduccionMusical.js";
import mEstudio from "./models/mEstudio.js";

// Equivalencias con el bloque del profesor:
//   CabinaEstandar -> mServicio | VideoPodcast -> mGrabacionVideo
//   ProduccionMusical -> mProduccionMusical | EstudioMultimedia -> mEstudio
//   claves JSON: cliente, horas, clipsRedes (los constructores aceptan ambos nombres)

const detalle = (r: mServicio): string =>
  `${r.nombreCliente} -> Respaldo: $${r.cargoRespaldo().toFixed(2)} | Total: $${r.montoTotal().toFixed(2)} | Datos: ${r.respaldoTemporal()} GB`;

function procesar(reservas: mServicio[]): string[] {
  const estudio: mEstudio = new mEstudio();
  reservas.forEach((r) => estudio.procesarReserva(r));
  return [
    ...reservas.map(detalle),
    `Total recaudado por respaldo: $${estudio.totalRespaldo.toFixed(2)}`,
    `Ingreso total del estudio: $${estudio.ingresoTotalEstudio.toFixed(2)}`,
    `Promedio de horas reservadas: ${estudio.promedioHoraReservada.toFixed(2)} h`,
    `Cliente con mayor volumen de datos: ${estudio.nombreClienteMaxDato}`,
  ];
}

// a) Dataset A (Original de la guía)
const a1: mGrabacionVideo = new mGrabacionVideo({ cliente: "TechTalks", horas: 2, clipsRedes: true });
const a2: mProduccionMusical = new mProduccionMusical({ cliente: "Los Indie", horas: 4 });
const a3: mServicio = new mServicio({ cliente: "Mente Clara", horas: 3 });
const a4: mGrabacionVideo = new mGrabacionVideo({ cliente: "CodeCast", horas: 3, clipsRedes: false });
export const lineasA: string[] = procesar([a1, a2, a3, a4]);

// b) Dataset B (Serie de validación / Antier)
const b1: mServicio = new mServicio({ cliente: "Voz Libre", horas: 2 });
const b2: mProduccionMusical = new mProduccionMusical({ cliente: "Trio Jazz", horas: 3 }); // frontera: 3 h exactas, sí paga respaldo
const b3: mGrabacionVideo = new mGrabacionVideo({ cliente: "DevTalks", horas: 4, clipsRedes: false });
const b4: mProduccionMusical = new mProduccionMusical({ cliente: "Banda Solar", horas: 5 }); // > 3 h: respaldo gratis
const b5: mGrabacionVideo = new mGrabacionVideo({ cliente: "PixelCast", horas: 2, clipsRedes: true });
export const lineasB: string[] = procesar([b1, b2, b3, b4, b5]);

console.log("--- Dataset A ---");
lineasA.forEach((l) => console.log(l));
console.log("--- Dataset B ---");
lineasB.forEach((l) => console.log(l));
