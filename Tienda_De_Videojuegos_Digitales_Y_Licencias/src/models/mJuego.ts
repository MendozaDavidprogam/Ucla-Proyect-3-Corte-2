import mItem from "./mItem.js";

export default class mJuego extends mItem {
  private _gamePass: boolean = false;
  private _edicionDeluxe: boolean = false;

  constructor({
    id,
    nombre,
    precioBase,
    gamePass,
    edicionDeluxe,
  }: {
    id: string;
    nombre: string;
    precioBase: number;
    gamePass: boolean;
    edicionDeluxe: boolean;
  }) {
    super({ id, nombre, precioBase });
    this.gamePass = gamePass;
    this.edicionDeluxe = edicionDeluxe;
  }

  set gamePass(valor: boolean) {
    this._gamePass = valor;
  }
  get gamePass(): boolean {
    return this._gamePass;
  }

  set edicionDeluxe(valor: boolean) {
    this._edicionDeluxe = valor;
  }
  get edicionDeluxe(): boolean {
    return this._edicionDeluxe;
  }

  override montoFinal(): number {
    const conImpuesto = super.montoFinal() * 1.08;
    if (this.gamePass === true) {
      return conImpuesto * 0.8 + this.seguroDigital();
    } else {
      return conImpuesto + this.seguroDigital();
    }
  }

  override seguroDigital(): number {
    if (this.gamePass === true) {
      return 0;
    } else {
      return super.seguroDigital();
    }
  }

  override nubeGB(): number {
    let nube = super.nubeGB() + 45;
    if (this.edicionDeluxe === true) {
      nube = nube + 15;
    }
    return nube;
  }
}
