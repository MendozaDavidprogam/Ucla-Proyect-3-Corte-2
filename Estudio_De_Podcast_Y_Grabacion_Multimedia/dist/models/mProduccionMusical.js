import mServicio from "./mServicio.js";
export class mProduccionMusical extends mServicio {
    constructor({ nombreCliente, cliente, horaReservada, horas, tipoServicio, }) {
        super({
            nombreCliente: nombreCliente ?? cliente,
            horaReservada: horaReservada ?? horas,
            tipoServicio: tipoServicio ?? "Musical",
        });
    }
    descuento() {
        if (this.horaReservada > 3) {
            return ((super.montoTotal() + this.horaReservada * 5) * 0.10);
        }
        return 0;
    }
    montoTotal() {
        return super.montoTotal() + (this.horaReservada * 5) - this.descuento();
    }
    cargoRespaldo() {
        if (this.horaReservada > 3) {
            return 0;
        }
        return super.cargoRespaldo();
    }
    servicio() {
        return "Musical";
    }
    respaldoTemporal() {
        return this.horaReservada * 4;
    }
}
//# sourceMappingURL=mProduccionMusical.js.map