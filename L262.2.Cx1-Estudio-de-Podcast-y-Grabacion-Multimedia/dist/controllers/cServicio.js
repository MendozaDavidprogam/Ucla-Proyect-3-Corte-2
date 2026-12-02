import { mEstandar } from "../models/mEstandar.js";
import { mGrabacionVideo } from "../models/mGrabacionVideo.js";
import { mProduccionMusical } from "../models/mProduccionMusical.js";
export default class cServicio {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.cancelar());
        this.vista.onAceptar(() => this.aceptar());
    }
    solicitarServicio(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    cancelar() {
        this.callback(null);
        this.vista.ocultar();
    }
    aceptar() {
        const nombreCliente = this.vista.nombreCliente.trim();
        const horasReservadas = this.vista.horasReservadas;
        if (!nombreCliente || !Number.isFinite(horasReservadas) || horasReservadas <= 0) {
            this.vista.reportarError("Ingresa el nombre del cliente y una cantidad de horas mayor que cero.");
            return;
        }
        const datos = { nombreCliente, horaReservada: horasReservadas };
        let servicio;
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
//# sourceMappingURL=cServicio.js.map