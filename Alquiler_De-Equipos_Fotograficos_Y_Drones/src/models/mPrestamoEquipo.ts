export abstract class mPrestamoEquipo {
  protected _codigo: string = "";
  protected _diaAlquiler: number = 0;

  constructor(codigo: string, diaAlquiler: number) {
    this.codigo = codigo;
    this.diaAlquiler = diaAlquiler;
  }

  protected get _seguroBasico(): number {
    return 5;
  }

  set codigo(codigo: string) {
    this._codigo = codigo.trim();
  }

  get codigo(): string {
    return this._codigo;
  }

  set diaAlquiler(diaAlquiler: number) {
    const valor = +diaAlquiler;
    this._diaAlquiler = Number.isFinite(valor) && valor >= 0 ? valor : 0;
  }

  get diaAlquiler(): number {
    return this._diaAlquiler;
  }

  abstract tarifaDiaria(): number;
  abstract porcentajeBaseDeposito(): number;

  descuentoDeposito(): number {
    return this.diaAlquiler >= 3 ? 0.05 : 0;
  }

  porcentajeDeposito(): number {
    return this.porcentajeBaseDeposito() - this.descuentoDeposito();
  }

  depositoGarantia(): number {
    return this.montoAlquiler() * this.porcentajeDeposito();
  }

  montoAlquiler(): number {
    return this._seguroBasico + this.tarifaDiaria() * this.diaAlquiler;
  }
}