import  mServicio  from "./mServicio.js";

export class mProduccionMusical extends mServicio {

    constructor({
        nombreCliente,
        cliente,
        horaReservada,
        horas,
        tipoServicio,
    }: {
        nombreCliente?: string;
        cliente?: string;
        horaReservada?: number;
        horas?: number;
        tipoServicio?: string;
    }) {
        super({
            nombreCliente: nombreCliente ?? cliente,
            horaReservada: horaReservada ?? horas,
            tipoServicio: tipoServicio ?? "Musical",
        });
    }
    descuento(): number {
        if (this.horaReservada > 3){
            return ((super.montoTotal() + this.horaReservada * 5) * 0.10);
        }
        return 0;
    }

    override montoTotal(): number {
        return super.montoTotal() + (this.horaReservada * 5) - this.descuento();
    }
    override cargoRespaldo(): number {
        if (this.horaReservada > 3) {
            return 0;
        }
        return super.cargoRespaldo();
    }
    override servicio(): string {
        return "Musical";
    }
    override respaldoTemporal(): number {
        return this.horaReservada * 4;
    }

}  
