import mServicio from "./models/mServicio.js"
import mEstudio from "./models/mEstudio.js"
import { mGrabacionVideo } from "./models/mGrabacionVideo.js"
import { mProduccionMusical } from "./models/mProduccionMusical.js"

const r1: mServicio = new mServicio({
  cliente: "Voz Libre",
  horas: 2,
});

const r2: mProduccionMusical = new mProduccionMusical({
  cliente: "Trio Jazz",
  horaReservada: 3,
});

const r3: mGrabacionVideo = new mGrabacionVideo({
  cliente: "DevTalks",
  horaReservada: 4,
  clipsRedes: false,
});

const r4: mProduccionMusical = new mProduccionMusical({
  cliente: "Banda Solar",
  horaReservada: 5,
});

const r5: mGrabacionVideo = new mGrabacionVideo({
  cliente: "PixelCast",
  horaReservada: 2,
  clipsRedes: true,
});

const estudio: mEstudio = new mEstudio();
const reservas: mServicio[] = [r1, r2, r3, r4, r5];

for (const reserva of reservas) {
  estudio.procesarReserva(reserva);
  console.log(
    `${reserva.nombreCliente} -> Total: $${reserva.montoTotal().toFixed(2)} | Datos: ${reserva.respaldoTemporal()} GB`
  );
}

console.log(`Ingreso total del estudio: $${estudio.ingresoTotalEstudio.toFixed(2)}`);
console.log(`Promedio de horas reservadas: ${estudio.promedioHoraReservada.toFixed(2)} h`);
console.log(`Cliente con mayor volumen de datos: ${estudio.nombreClienteMaxDato}`);
