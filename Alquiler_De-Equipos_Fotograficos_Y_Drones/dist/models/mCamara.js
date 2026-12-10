import { mPrestamoEquipo } from "./mPrestamoEquipo.js";
export class mCamara extends mPrestamoEquipo {
    _accesorioLentes = false;
    constructor(codigo, diaAlquiler, accesorioLentes) {
        super(codigo, diaAlquiler);
        this.accesorioLentes = accesorioLentes;
    }
    set accesorioLentes(valor) {
        this._accesorioLentes = Boolean(valor);
    }
    get accesorioLentes() {
        return this._accesorioLentes;
    }
    tarifaDiaria() {
        const tarifaBaseCamara = 18.0;
        const extraLentes = 7.0;
        return this._accesorioLentes ? tarifaBaseCamara + extraLentes : tarifaBaseCamara;
    }
    porcentajeBaseDeposito() {
        return 0.5;
    }
    descuentoDeposito() {
        if (this._accesorioLentes) {
            return 0;
        }
        return super.descuentoDeposito();
    }
}
//# sourceMappingURL=mCamara.js.map