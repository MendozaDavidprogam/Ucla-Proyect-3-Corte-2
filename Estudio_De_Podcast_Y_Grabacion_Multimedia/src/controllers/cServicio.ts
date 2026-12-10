import { iServicio } from "../interfaces/iServicio.js";
import mServicio from "../models/mServicio.js";
import { mGrabacionVideo } from "../models/mGrabacionVideo.js";
import {mProduccionMusical} from "../models/mProduccionMusical.js"

export default class cServicio {
  private vista: iServicio;
  private callback!: (servicio: mServicio | null) => void;

  constructor(vista: iServicio) {
    this.vista = vista;
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }

  solicitarReparacion(callback: (servicio: mServicio | null) => void): void {
    this.callback = callback;
    this.vista.mostrar();
  }

  private btCancelarOnClick(): void {
    this.callback(null);
    this.vista.ocultar();
  }

  private btAceptarOnClick(): void {
    const datos = {
      nombreCliente: this.vista.nombreCliente,
      horaReservada: this.vista.horaReservada,
      tipoServicio: this.vista.tipoServicio,
      
    };

    let servicio: mServicio;

    switch (datos.tipoServicio) {
      case "Estandar":
        servicio = new mServicio(datos);
        break;
      case "Grabacion":
        servicio = new mGrabacionVideo({
          ...datos,
          edicionVertical: this.vista.edicionVertical,
        });
        break;
      case "Musical":
        servicio = new mProduccionMusical(datos);
        break;
      default:
        throw new Error(`Tipo de servicio desconocido: ${datos.tipoServicio}`);
    }

    this.callback(servicio);
    this.vista.ocultar();
  }
}
