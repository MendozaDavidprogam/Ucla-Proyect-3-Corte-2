import mItem from "./mItem.js";
export default class mMonedas extends mItem {
    constructor({ id, nombre, precioBase, }) {
        super({ id, nombre, precioBase });
    }
    montoFinal() {
        return super.montoFinal() + 1.2;
    }
    nubeGB() {
        return super.nubeGB() + 0.5;
    }
    bonoCreditos() {
        if (this.precioBase > 20) {
            return this.precioBase * 0.15;
        }
        else {
            return super.bonoCreditos();
        }
    }
}
//# sourceMappingURL=mMonedas.js.map