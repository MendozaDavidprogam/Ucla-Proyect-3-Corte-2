export class mServicio {
    _nombreCliente;
    _horaReservada;
    _tipoServicio;
    constructor({ nombreCliente, horaReservada, tipoServicio, }) {
        this._nombreCliente = nombreCliente.trim();
        this._horaReservada = +horaReservada;
        this._tipoServicio = tipoServicio.trim();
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
}
//# sourceMappingURL=mServicio.js.map