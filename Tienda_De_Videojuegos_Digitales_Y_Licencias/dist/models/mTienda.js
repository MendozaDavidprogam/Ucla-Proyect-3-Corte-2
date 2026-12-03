export default class mTienda {
    acumFacturado = 0;
    acumBonos = 0;
    acumNube = 0;
    constructor() {
        this.acumFacturado = 0;
        this.acumBonos = 0;
        this.acumNube = 0;
    }
    procesarItem(i) {
        this.acumFacturado += i.montoFinal();
        this.acumBonos += i.bonoCreditos();
        this.acumNube += i.nubeGB();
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
}
//# sourceMappingURL=mTienda.js.map