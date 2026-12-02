import { mServicio } from "./mServicio.js";
export class mProduccionMusical extends mServicio {
    constructor({ nombreCliente, horaReservada, tipoServicio, }) {
        super({ nombreCliente, horaReservada, tipoServicio });
    }
    montoTotal() {
        const total = (this.horaReservada * 12) + (this.horaReservada * 5);
        if (this.horaReservada > 3) {
            return total - (total * 0.10);
        }
        else {
            return total;
        }
    }
    servicio() {
        return "Musical";
    }
    respaldoTemporal() {
        return this.horaReservada * 4;
    }
}
//# sourceMappingURL=mProduccionMusical.js.map