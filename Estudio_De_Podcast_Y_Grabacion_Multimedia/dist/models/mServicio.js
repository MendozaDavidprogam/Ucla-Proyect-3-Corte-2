export default class Servicio {
    _nombreCliente;
    _horaReservada;
    _tipoServicio;
    constructor({ nombreCliente, cliente, horaReservada, horas, tipoServicio, }) {
        this._nombreCliente = (nombreCliente ?? cliente ?? "").trim();
        this._horaReservada = +(horaReservada ?? horas ?? 0);
        this._tipoServicio = (tipoServicio ?? "Estandar").trim();
    }
    set nombreCliente(nc) {
        this._nombreCliente = nc.trim();
    }
    get nombreCliente() {
        return this._nombreCliente;
    }
    set horaReservada(hr) {
        this._horaReservada = +hr;
    }
    get horaReservada() {
        return this._horaReservada;
    }
    set tipoServicio(ts) {
        this._tipoServicio = ts.trim();
    }
    get tipoServicio() {
        return this._tipoServicio;
    }
    cargoRespaldo() {
        return this.respaldoTemporal() * 0.10;
    }
    montoTotal() {
        return this.horaReservada * 12 + this.cargoRespaldo();
    }
    servicio() {
        return "Estandar";
    }
    respaldoTemporal() {
        return this.horaReservada * 2;
    }
}
//# sourceMappingURL=mServicio.js.map