import { mServicio } from "./mServicio.js";
export class mEstandar extends mServicio {
    constructor({ nombreCliente, horaReservada, tipoServicio, }) {
        super({ nombreCliente, horaReservada, tipoServicio });
    }
    montoTotal() {
        return this.horaReservada * 12;
    }
    servicio() {
        return "Estandar";
    }
    respaldoTemporal() {
        return this.horaReservada * 2;
    }
}
//# sourceMappingURL=mEstandar.js.map