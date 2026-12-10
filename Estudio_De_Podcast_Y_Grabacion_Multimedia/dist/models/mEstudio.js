export default class mEstudio {
    acMontoTotal = 0;
    acRespaldo = 0;
    acHoraReservada = 0;
    cntHora = 0;
    auxNombreCliente = "";
    maxDato = 0;
    procesarServicio(s) {
        const montoTotal = s.montoTotal();
        this.acMontoTotal += montoTotal;
        this.acRespaldo += s.cargoRespaldo();
        this.acHoraReservada += s.horaReservada;
        this.cntHora++;
        if (this.maxDato < s.respaldoTemporal()) {
            this.maxDato = s.respaldoTemporal();
            this.auxNombreCliente = s.nombreCliente;
        }
    }
    procesarReserva(s) {
        this.procesarServicio(s);
    }
    get ingresoTotalEstudio() {
        return this.acMontoTotal;
    }
    get totalRespaldo() {
        return this.acRespaldo;
    }
    get promedioHoraReservada() {
        if (this.cntHora === 0)
            return 0;
        return this.acHoraReservada / this.cntHora;
    }
    get nombreClienteMaxDato() {
        return this.auxNombreCliente;
    }
}
//# sourceMappingURL=mEstudio.js.map