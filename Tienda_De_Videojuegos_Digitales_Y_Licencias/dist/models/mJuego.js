import mItem from "./mItem.js";
export default class mJuego extends mItem {
    _gamePass = false;
    _edicionDeluxe = false;
    constructor({ id, nombre, precioBase, gamePass, edicionDeluxe, }) {
        super({ id, nombre, precioBase });
        this.gamePass = gamePass;
        this.edicionDeluxe = edicionDeluxe;
    }
    set gamePass(valor) {
        this._gamePass = valor;
    }
    get gamePass() {
        return this._gamePass;
    }
    set edicionDeluxe(valor) {
        this._edicionDeluxe = valor;
    }
    get edicionDeluxe() {
        return this._edicionDeluxe;
    }
    montoFinal() {
        const conImpuesto = super.montoFinal() * 1.08;
        if (this.gamePass === true) {
            return conImpuesto * 0.8 + this.seguroDigital();
        }
        else {
            return conImpuesto + this.seguroDigital();
        }
    }
    seguroDigital() {
        if (this.gamePass === true) {
            return 0;
        }
        else {
            return super.seguroDigital();
        }
    }
    nubeGB() {
        let nube = super.nubeGB() + 45;
        if (this.edicionDeluxe === true) {
            nube = nube + 15;
        }
        return nube;
    }
}
//# sourceMappingURL=mJuego.js.map