import { mServicio } from "./mServicio.js";

export class mEstandar extends mServicio {

  constructor({
    nombreCliente,
    horaReservada,
    tipoServicio,
  }: {
    nombreCliente: string;
    horaReservada: number;
    tipoServicio: string;
  }){
    super({ nombreCliente, horaReservada, tipoServicio });
    
  } 
  override montoTotal(): number {
    return this.horaReservada * 12
  }
  override servicio(): string {
    return "Estandar";
  }
  override respaldoTemporal(): number {
    return this.horaReservada*2
  }


  
}
