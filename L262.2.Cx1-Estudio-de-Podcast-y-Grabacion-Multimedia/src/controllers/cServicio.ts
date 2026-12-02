import { iServicio } from "../interfaces/iServicio.js";
import { mEstandar } from "../models/mEstandar.js";
import { mGrabacionVideo } from "../models/mGrabacionVideo.js";
import { mProduccionMusical } from "../models/mProduccionMusical.js";
import { mServicio } from "../models/mServicio.js";

export default class cServicio {
  private vista: iServicio;
  private callback!: (servicio: mServicio | null) => void;

  constructor(vista: iServicio) {
    this.vista = vista;
    this.vista.onCancelar(() => this.cancelar());
    this.vista.onAceptar(() => this.aceptar());
  }

  solicitarServicio(callback: (servicio: mServicio | null) => void): void {
    this.callback = callback;
    this.vista.mostrar();
  }

  private cancelar(): void {
    this.callback(null);
    this.vista.ocultar();
  }

  private aceptar(): void {
    const nombreCliente = this.vista.nombreCliente.trim();
    const horasReservadas = this.vista.horasReservadas;

    if (!nombreCliente || !Number.isFinite(horasReservadas) || horasReservadas <= 0) {
      this.vista.reportarError("Ingresa el nombre del cliente y una cantidad de horas mayor que cero.");
      return;
    }

    const datos = { nombreCliente, horaReservada: horasReservadas };
    let servicio: mServicio;

    switch (this.vista.tipoServicio) {
      case "estandar":
        servicio = new mEstandar({ ...datos, tipoServicio: "Estandar" });
        break;
      case "video":
        servicio = new mGrabacionVideo({
          ...datos,
          tipoServicio: "Video Podcast",
          edicionVertical: this.vista.edicionVertical,
        });
        break;
      case "musical":
        servicio = new mProduccionMusical({ ...datos, tipoServicio: "Musical" });
        break;
      default:
        this.vista.reportarError("Selecciona un tipo de servicio válido.");
        return;
    }

    this.callback(servicio);
    this.vista.ocultar();
  }
}
