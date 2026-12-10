export default class mItem {
    _id = "";
    _nombre = "";
    _precioBase = 0;
    constructor({ id, nombre, precioBase, }) {
        this.id = id;
        this.nombre = nombre;
        this.precioBase = precioBase;
    }
    set id(valor) {
        this._id = valor.trim();
    }
    get id() {
        return this._id;
    }
    set nombre(valor) {
        this._nombre = valor.trim();
    }
    get nombre() {
        return this._nombre;
    }
    set precioBase(valor) {
        const numero = +valor;
        this._precioBase = Number.isFinite(numero) && numero > 0 ? numero : 0;
    }
    get precioBase() {
        return this._precioBase;
    }
    montoFinal() {
        return this.precioBase;
    }
    nubeGB() {
        return 0;
    }
    bonoCreditos() {
        return 0;
    }
    seguroDigital() {
        return this.precioBase * 0.02;
    }
    reportar() {
        return `${this.id} (${this.nombre}) -> Seguro: $${this.seguroDigital().toFixed(2)} | Total: $${this.montoFinal().toFixed(2)} | Nube: ${this.nubeGB().toFixed(1)} GB`;
    }
}
//# sourceMappingURL=mItem.js.map