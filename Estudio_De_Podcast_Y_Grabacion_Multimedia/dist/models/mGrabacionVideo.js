import { mServicio } from "./mServicio.js";
export class mGrabacionVideo extends mServicio {
    _edicionVertical;
    constructor({ nombreCliente, horaReservada, tipoServicio, edicionVertical }) {
        super({ nombreCliente, horaReservada, tipoServicio });
        this._edicionVertical = edicionVertical;
    }
    set edicionVertical(ev) {
        this._edicionVertical = ev;
    }
    get edicionVertical() {
        return this._edicionVertical;
    }
    montoFijo() {
        if (this.edicionVertical === true) {
            return 18;
        }
        else {
            return 0;
        }
    }
    montoTotal() {
        return (this.horaReservada * 12) + (this.horaReservada * 8) + this.montoFijo();
    }
    servicio() {
        return "Video Podcast";
    }
    respaldoTemporal() {
        return this.horaReservada * 15;
    }
}
//# sourceMappingURL=mGrabacionVideo.js.map