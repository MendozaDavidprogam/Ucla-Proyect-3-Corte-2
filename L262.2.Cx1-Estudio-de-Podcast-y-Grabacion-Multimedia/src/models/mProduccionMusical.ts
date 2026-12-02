import { mServicio } from "./mServicio.js";

export class mProduccionMusical extends mServicio {

    constructor({
        nombreCliente,
        horaReservada,
        tipoServicio,
    }: {
        nombreCliente: string;
        horaReservada: number;
        tipoServicio: string;
    }) {
        super({ nombreCliente, horaReservada, tipoServicio });
    }

    override montoTotal(): number {
        const total = (this.horaReservada * 12) + (this.horaReservada * 5);
        if (this.horaReservada > 3) {
            return total - (total * 0.10);
        }
        else { return total; }
    }
    override servicio(): string {
        return "Musical";
    }
    override respaldoTemporal(): number {
        return this.horaReservada * 4;
    }

}  
