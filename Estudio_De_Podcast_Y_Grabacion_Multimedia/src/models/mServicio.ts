export default class Servicio {
  protected _nombreCliente: string;
  protected _horaReservada: number;
  protected _tipoServicio: string;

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
    this._nombreCliente = (nombreCliente ?? cliente ?? "").trim();
    this._horaReservada = +(horaReservada ?? horas ?? 0);
    this._tipoServicio = (tipoServicio ?? "Estandar").trim();
  }

  set nombreCliente(nc: string) {
    this._nombreCliente = nc.trim();
  }

  get nombreCliente(): string {
    return this._nombreCliente;
  }

  set horaReservada(hr: number) {
    this._horaReservada = +hr;
  }

  get horaReservada(): number {
    return this._horaReservada;
  }

  set tipoServicio(ts: string) {
    this._tipoServicio = ts.trim();
  }
  
  get tipoServicio(): string {
    return this._tipoServicio;
  }
  cargoRespaldo(): number {
    return this.respaldoTemporal() * 0.10;
  }
  montoTotal(): number {
    return this.horaReservada * 12 + this.cargoRespaldo();
  }
  servicio(): string {
    return "Estandar";
  }
  respaldoTemporal(): number {
    return this.horaReservada*2
  }
}
