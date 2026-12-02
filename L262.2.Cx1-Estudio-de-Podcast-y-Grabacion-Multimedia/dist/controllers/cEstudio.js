import mEstudio from "../models/mEstudio.js";
export default class cEstudio {
    vista;
    controladorServicio;
    estudio = new mEstudio();
    constructor(vista, controladorServicio) {
        this.vista = vista;
        this.controladorServicio = controladorServicio;
        this.vista.onNuevoServicio(() => this.procesarServicio());
    }
    procesarServicio() {
        this.controladorServicio.solicitarServicio((servicio) => {
            if (servicio === null)
                return;
            this.estudio.procesarServicio(servicio);
            this.vista.reportar({
                nombreCliente: servicio.nombreCliente,
                monto: servicio.montoTotal(),
                datosGB: servicio.respaldoTemporal(),
                ingresoTotal: this.estudio.ingresoTotalEstudio,
                promedioHoras: this.estudio.promedioHoraReservada,
                nombreClienteMaxDato: this.estudio.nombreClienteMaxDato,
            });
        });
    }
}
//# sourceMappingURL=cEstudio.js.map