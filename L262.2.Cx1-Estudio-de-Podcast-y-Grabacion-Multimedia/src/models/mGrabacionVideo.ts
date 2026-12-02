import { mServicio } from "./mServicio.js";

export class mGrabacionVideo extends mServicio {
  private _edicionVertical: boolean;

  constructor({
    nombreCliente,
    horaReservada,
    tipoServicio,
    edicionVertical
  }: {
    nombreCliente: string;
    horaReservada: number;
    tipoServicio: string;
    edicionVertical:boolean
  }){
    super({ nombreCliente, horaReservada, tipoServicio });
    this._edicionVertical = edicionVertical
    
  } 

  set edicionVertical(ev: boolean) {
    this._edicionVertical = ev;
  }

  get edicionVertical(): boolean {
    return this._edicionVertical;
  }
  montoFijo():number{
    if (this.edicionVertical === true){
      return 18;
    }
    else {return 0}
  }

  override montoTotal(): number {
    return (this.horaReservada*12) + (this.horaReservada*8) + this.montoFijo()
  }
  override servicio(): string {
    return "Video Podcast";
  }
  override respaldoTemporal(): number {
    return this.horaReservada* 15;
  }

}  
