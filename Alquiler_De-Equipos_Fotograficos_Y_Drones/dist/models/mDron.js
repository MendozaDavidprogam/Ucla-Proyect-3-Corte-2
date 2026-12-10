import { mPrestamoEquipo } from "./mPrestamoEquipo.js";
export class mDron extends mPrestamoEquipo {
    _licenciaVuelo = false;
    constructor(codigo, diaAlquiler, licenciaVuelo) {
        super(codigo, diaAlquiler);
        this.licenciaVuelo = licenciaVuelo;
    }
    set licenciaVuelo(valor) {
        this._licenciaVuelo = Boolean(valor);
    }
    get licenciaVuelo() {
        return this._licenciaVuelo;
    }
    tarifaDiaria() {
        const tarifaBaseDron = 22.0;
        return this._licenciaVuelo ? tarifaBaseDron * 0.85 : tarifaBaseDron;
    }
    porcentajeBaseDeposito() {
        return 0.8;
    }
    descuentoDeposito() {
        if (this._licenciaVuelo) {
            return super.descuentoDeposito() * 2;
        }
        return super.descuentoDeposito();
    }
}
//# sourceMappingURL=mDron.js.map