import mItem from "./mItem.js";
import mMonedas from "./mMonedas.js";

export default class mTienda {
  private acumFacturado: number = 0;
  private acumBonos: number = 0;
  private acumNube: number = 0;
  private acumSeguros: number = 0;

  constructor() {
    this.acumFacturado = 0;
    this.acumBonos = 0;
    this.acumNube = 0;
    this.acumSeguros = 0;
  }

  procesarItem(i: mItem): void {
    this.acumFacturado += i.montoFinal();
    if (i instanceof mMonedas) {
      this.acumBonos += i.bonoCreditos();
    }
    this.acumNube += i.nubeGB();
    this.acumSeguros += i.seguroDigital();
  }

  totalFacturado(): number {
    return this.acumFacturado;
  }

  totalBonos(): number {
    return this.acumBonos;
  }

  totalNube(): number {
    return this.acumNube;
  }

  totalSeguros(): number {
    return this.acumSeguros;
  }
}
