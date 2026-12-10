import mServicio  from "./mServicio.js";

export class mGrabacionVideo extends mServicio {
  private _edicionVertical: boolean;

  constructor({
    nombreCliente,
    cliente,
    horaReservada,
    horas,
    tipoServicio,
    edicionVertical,
    clipsRedes
  }: {
    nombreCliente?: string;
    cliente?: string;
    horaReservada?: number;
    horas?: number;
    tipoServicio?: string;
    edicionVertical?: boolean;
    clipsRedes?: boolean;
  }){
    super({
      nombreCliente: nombreCliente ?? cliente,
      horaReservada: horaReservada ?? horas,
      tipoServicio: tipoServicio ?? "Grabacion",
    });
    this._edicionVertical = edicionVertical ?? clipsRedes ?? false
    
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
    return super.montoTotal() + (this.horaReservada * 8) + this.montoFijo()
  }
  override cargoRespaldo(): number {
    return Math.max(4.0, super.cargoRespaldo());
  }
  override servicio(): string {
    return "Video Podcast";
  }
  override respaldoTemporal(): number {
    return this.horaReservada * 15;
  }

}  
