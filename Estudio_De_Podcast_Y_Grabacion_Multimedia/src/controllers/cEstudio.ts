import { iEstudio } from "../interfaces/iEstudio.js";
import { mServicio } from "../models/mServicio.js";
import mEstudio from "../models/mEstudio.js";
import cServicio from "./cServicio.js";

export default class cEstudio {
  private estudio = new mEstudio();

  constructor(
    private vista: iEstudio,
    private controladorServicio: cServicio,
  ) {
    this.vista.onNuevoServicio(() => this.procesarServicio());
  }

  private procesarServicio(): void {
    this.controladorServicio.solicitarServicio((servicio: mServicio | null) => {
      if (servicio === null) return;

      this.estudio.procesarServicio(servicio);
      this.vista.reportar({
        nombreCliente: servicio.nombreCliente,
        monto: servicio.montoTotal(),
        datosGB: servicio.respaldoTemporal(),
        ingresoTotal: this.estudio.ingresoTotalEstudio,
        promedioHoras: this.estudio.promedioHoraReservada,
        nombreClienteMaxDato: this.estudio.nombreClienteMaxDato,
      });
    });
  }
}
