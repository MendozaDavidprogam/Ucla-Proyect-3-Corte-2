import mItem from "./mItem.js";
export default class mMonedas extends mItem {
    constructor({ id, nombre, precioBase, }) {
        super({ id, nombre, precioBase });
    }
    montoFinal() {
        return super.montoFinal() + 1.2 + this.seguroDigital();
    }
    nubeGB() {
        return 0.5;
    }
    seguroDigital() {
        return super.seguroDigital() * 2;
    }
    bonoCreditos() {
        if (this.precioBase > 20) {
            return this.precioBase * 0.15;
        }
        return 0;
    }
}
//# sourceMappingURL=mMonedas.js.map