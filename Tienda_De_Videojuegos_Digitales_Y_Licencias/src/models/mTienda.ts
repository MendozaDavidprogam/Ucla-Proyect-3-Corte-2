import mItem from "./mItem.js";

export default class mTienda {
  private acumFacturado: number = 0;
  private acumBonos: number = 0;
  private acumNube: number = 0;

  constructor() {
    this.acumFacturado = 0;
    this.acumBonos = 0;
    this.acumNube = 0;
  }

  procesarItem(i: mItem): void {
    this.acumFacturado += i.montoFinal();
    this.acumBonos += i.bonoCreditos();
    this.acumNube += i.nubeGB();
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
}
