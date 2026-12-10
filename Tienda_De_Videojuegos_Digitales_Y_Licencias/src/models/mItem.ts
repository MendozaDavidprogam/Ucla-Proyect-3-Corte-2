export default class mItem {
  protected _id: string = "";
  protected _nombre: string = "";
  protected _precioBase: number = 0;

  constructor({
    id,
    nombre,
    precioBase,
  }: {
    id: string;
    nombre: string;
    precioBase: number;
  }) {
    this.id = id;
    this.nombre = nombre;
    this.precioBase = precioBase;
  }

  set id(valor: string) {
    this._id = valor.trim();
  }
  get id(): string {
    return this._id;
  }

  set nombre(valor: string) {
    this._nombre = valor.trim();
  }
  get nombre(): string {
    return this._nombre;
  }

  set precioBase(valor: number) {
    const numero = +valor;
    this._precioBase = Number.isFinite(numero) && numero > 0 ? numero : 0;
  }
  get precioBase(): number {
    return this._precioBase;
  }

  montoFinal(): number {
    return this.precioBase;
  }

  nubeGB(): number {
    return 0;
  }

  bonoCreditos(): number {
    return 0;
  }

  seguroDigital(): number {
    return this.precioBase * 0.02;
  }

  reportar(): string {
    return `${this.id} (${this.nombre}) -> Seguro: $${this.seguroDigital().toFixed(2)} | Total: $${this.montoFinal().toFixed(2)} | Nube: ${this.nubeGB().toFixed(1)} GB`;
  }
}
