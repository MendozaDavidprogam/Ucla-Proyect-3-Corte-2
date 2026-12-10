import mServicio from "../models/mServicio.js";
import { mGrabacionVideo } from "../models/mGrabacionVideo.js";
import { mProduccionMusical } from "../models/mProduccionMusical.js";
export default class cServicio {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarReparacion(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        const datos = {
            nombreCliente: this.vista.nombreCliente,
            horaReservada: this.vista.horaReservada,
            tipoServicio: this.vista.tipoServicio,
        };
        let servicio;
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
//# sourceMappingURL=cServicio.js.map