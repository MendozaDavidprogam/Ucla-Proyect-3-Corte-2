import mMonedas from "./mMonedas.js";
export default class mTienda {
    acumFacturado = 0;
    acumBonos = 0;
    acumNube = 0;
    acumSeguros = 0;
    constructor() {
        this.acumFacturado = 0;
        this.acumBonos = 0;
        this.acumNube = 0;
        this.acumSeguros = 0;
    }
    procesarItem(i) {
        this.acumFacturado += i.montoFinal();
        if (i instanceof mMonedas) {
            this.acumBonos += i.bonoCreditos();
        }
        this.acumNube += i.nubeGB();
        this.acumSeguros += i.seguroDigital();
    }
    totalFacturado() {
        return this.acumFacturado;
    }
    totalBonos() {
        return this.acumBonos;
    }
    totalNube() {
        return this.acumNube;
    }
    totalSeguros() {
        return this.acumSeguros;
    }
}
//# sourceMappingURL=mTienda.js.map