export class mPrestamoEquipo {
    _codigo = "";
    _diaAlquiler = 0;
    constructor(codigo, diaAlquiler) {
        this.codigo = codigo;
        this.diaAlquiler = diaAlquiler;
    }
    get _seguroBasico() {
        return 5;
    }
    set codigo(codigo) {
        this._codigo = codigo.trim();
    }
    get codigo() {
        return this._codigo;
    }
    set diaAlquiler(diaAlquiler) {
        const valor = +diaAlquiler;
        this._diaAlquiler = Number.isFinite(valor) && valor >= 0 ? valor : 0;
    }
    get diaAlquiler() {
        return this._diaAlquiler;
    }
    descuentoDeposito() {
        return this.diaAlquiler >= 3 ? 0.05 : 0;
    }
    porcentajeDeposito() {
        return this.porcentajeBaseDeposito() - this.descuentoDeposito();
    }
    depositoGarantia() {
        return this.montoAlquiler() * this.porcentajeDeposito();
    }
    montoAlquiler() {
        return this._seguroBasico + this.tarifaDiaria() * this.diaAlquiler;
    }
}
//# sourceMappingURL=mPrestamoEquipo.js.map