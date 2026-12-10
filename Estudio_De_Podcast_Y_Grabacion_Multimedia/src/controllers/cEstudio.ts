import mEstudio from "../models/mEstudio.js";
import { iEstudio } from "../interfaces/iEstudio.js";
import cServicio from "./cServicio.js";

export default class cEstudio {
  private mEstudio: mEstudio = new mEstudio();
  private vEstudio: iEstudio;
  private cServicio: cServicio;

  constructor(vistaEstudio: iEstudio, controladorServicio: cServicio) {
    this.vEstudio = vistaEstudio;
    this.cServicio = controladorServicio;

    this.vEstudio.onNuevaOrden(() => this.procesar1Orden());
  }

  private procesar1Orden(): void {
    this.cServicio.solicitarReparacion((servicio) => {
      if (servicio !== null) {
        this.mEstudio.procesarServicio(servicio);
        
        this.vEstudio.reportarServicio({
          nombreCliente: servicio.nombreCliente,
          montoTotal: servicio.montoTotal(),
          datoTemporal: servicio.respaldoTemporal(),
          cargoRespaldo: servicio.cargoRespaldo(),
        })

        this.vEstudio.reportar({
          totalRespaldo: this.mEstudio.totalRespaldo,
          ingresoTotalEstudio: this.mEstudio.ingresoTotalEstudio,
          promedioHoraReservada: this.mEstudio.promedioHoraReservada,
          auxNombreClienteMaxDato: this.mEstudio.nombreClienteMaxDato
        });
      }
    });
  }
}
