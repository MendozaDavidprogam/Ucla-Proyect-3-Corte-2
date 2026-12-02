export abstract class mServicio {
  protected _nombreCliente: string;
  protected _horaReservada: number;
  protected _tipoServicio: string;

  constructor({
    nombreCliente,
    horaReservada,
    tipoServicio,
  }: {
    nombreCliente: string;
    horaReservada: number;
    tipoServicio: string;
  }) {
    this._nombreCliente = nombreCliente.trim();
    this._horaReservada = +horaReservada;
    this._tipoServicio = tipoServicio.trim();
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
  abstract montoTotal(): number;
  abstract servicio():string;
  abstract respaldoTemporal():number;
}
