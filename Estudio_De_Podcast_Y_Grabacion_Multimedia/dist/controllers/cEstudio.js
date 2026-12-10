import mEstudio from "../models/mEstudio.js";
export default class cEstudio {
    mEstudio = new mEstudio();
    vEstudio;
    cServicio;
    constructor(vistaEstudio, controladorServicio) {
        this.vEstudio = vistaEstudio;
        this.cServicio = controladorServicio;
        this.vEstudio.onNuevaOrden(() => this.procesar1Orden());
    }
    procesar1Orden() {
        this.cServicio.solicitarReparacion((servicio) => {
            if (servicio !== null) {
                this.mEstudio.procesarServicio(servicio);
                this.vEstudio.reportarServicio({
                    nombreCliente: servicio.nombreCliente,
                    montoTotal: servicio.montoTotal(),
                    datoTemporal: servicio.respaldoTemporal(),
                    cargoRespaldo: servicio.cargoRespaldo(),
                });
                this.vEstudio.reportar({
                    totalRespaldo: this.mEstudio.totalRespaldo,
                    ingresoTotalEstudio: this.mEstudio.ingresoTotalEstudio,
                    promedioHoraReservada: this.mEstudio.promedioHoraReservada,
                    auxNombreClienteMaxDato: this.mEstudio.nombreClienteMaxDato
                });
            }
        });
    }
}
//# sourceMappingURL=cEstudio.js.map