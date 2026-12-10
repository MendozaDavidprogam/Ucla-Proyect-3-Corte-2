import mServicio from "./models/mServicio.js";
import { mGrabacionVideo } from "./models/mGrabacionVideo.js";
import { mProduccionMusical } from "./models/mProduccionMusical.js";
import mEstudio from "./models/mEstudio.js";

// 1. Instanciar los 5 objetos menores (mismos valores del profesor)
//    CabinaEstandar -> mServicio | VideoPodcast -> mGrabacionVideo
//    ProduccionMusical -> mProduccionMusical | EstudioMultimedia -> mEstudio
const r1: mServicio = new mServicio({
  cliente: "Voz Libre",
  horas: 2,
});
const r2: mProduccionMusical = new mProduccionMusical({
  cliente: "Trio Jazz",
  horas: 3, // Frontera: 3 h exactas (sin descuento 10%)
});
const r3: mGrabacionVideo = new mGrabacionVideo({
  cliente: "DevTalks",
  horas: 4,
  clipsRedes: false, // 60 GB (mayor volumen de datos)
});
const r4: mProduccionMusical = new mProduccionMusical({
  cliente: "Banda Solar",
  horas: 5, // > 3 h -> descuento 10% sobre $85.00
});
const r5: mGrabacionVideo = new mGrabacionVideo({
  cliente: "PixelCast",
  horas: 2,
  clipsRedes: true, // $40.00 + $18.00 = $58.00
});

// 2. Instanciar la clase procesadora (clase mayor)
const estudio: mEstudio = new mEstudio();

// 3. Enviar a procesar las 5 instancias menores
estudio.procesarReserva(r1);
estudio.procesarReserva(r2);
estudio.procesarReserva(r3);
estudio.procesarReserva(r4);
estudio.procesarReserva(r5);

// 4. Salida por pantalla (mismo formato que "Salida esperada")
const detalle = (r: mServicio): string =>
  `${r.nombreCliente} -> Total: $${r.montoTotal().toFixed(2)} | Datos: ${r.respaldoTemporal()} GB`;

export const lineas: string[] = [
  detalle(r1),
  detalle(r2),
  detalle(r3),
  detalle(r4),
  detalle(r5),
  `Ingreso total del estudio: $${estudio.ingresoTotalEstudio.toFixed(2)}`,
  `Promedio de horas reservadas: ${estudio.promedioHoraReservada.toFixed(2)} h`,
  `Cliente con mayor volumen de datos: ${estudio.nombreClienteMaxDato}`,
];

lineas.forEach((linea) => console.log(linea));
