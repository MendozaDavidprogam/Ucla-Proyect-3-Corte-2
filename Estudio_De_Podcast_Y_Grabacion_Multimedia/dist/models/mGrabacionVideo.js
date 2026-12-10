import mServicio from "./mServicio.js";
export class mGrabacionVideo extends mServicio {
    _edicionVertical;
    constructor({ nombreCliente, cliente, horaReservada, horas, tipoServicio, edicionVertical, clipsRedes }) {
        super({
            nombreCliente: nombreCliente ?? cliente,
            horaReservada: horaReservada ?? horas,
            tipoServicio: tipoServicio ?? "Grabacion",
        });
        this._edicionVertical = edicionVertical ?? clipsRedes ?? false;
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
        return super.montoTotal() + (this.horaReservada * 8) + this.montoFijo();
    }
    cargoRespaldo() {
        return Math.max(4.0, super.cargoRespaldo());
    }
    servicio() {
        return "Video Podcast";
    }
    respaldoTemporal() {
        return this.horaReservada * 15;
    }
}
//# sourceMappingURL=mGrabacionVideo.js.map