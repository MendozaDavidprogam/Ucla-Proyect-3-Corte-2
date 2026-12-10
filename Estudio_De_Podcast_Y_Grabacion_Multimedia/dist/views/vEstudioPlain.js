export default class vEstudio {
    vista;
    btNuevaServicio;
    listaServicio;
    lblTotalRespaldo;
    lblIngresoTotalEstudio;
    lblPromedioHoraReservada;
    lblAuxNombreClienteMaxDato;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevaServicio = document.getElementById("body_btNuevoServicio");
        this.listaServicio = document.getElementById("body_listaServicio");
        this.lblTotalRespaldo = document.getElementById("body_lblTotalRespaldo");
        this.lblIngresoTotalEstudio = document.getElementById("body_lblIngresoTotalEstudio");
        this.lblPromedioHoraReservada = document.getElementById("body_lblPromedioHoraReservada");
        this.lblAuxNombreClienteMaxDato = document.getElementById("body_lblNombreClienteMaxDato");
    }
    onNuevaOrden(callback) {
        this.btNuevaServicio.onclick = callback;
    }
    reportar({ totalRespaldo, promedioHoraReservada, ingresoTotalEstudio, auxNombreClienteMaxDato, }) {
        // Actualizar resumen
        this.lblTotalRespaldo.innerHTML = `$${totalRespaldo.toFixed(2)}`;
        this.lblIngresoTotalEstudio.innerHTML = `$${ingresoTotalEstudio.toFixed(2)}`;
        this.lblPromedioHoraReservada.innerHTML = `${promedioHoraReservada.toFixed(2)}h`;
        this.lblAuxNombreClienteMaxDato.innerHTML = auxNombreClienteMaxDato;
    }
    reportarServicio({ nombreCliente, datoTemporal, cargoRespaldo, montoTotal }) {
        const item = document.createElement("div");
        item.innerHTML = `<strong>Cliente:</strong> ${nombreCliente} -->  <strong>Respaldo:</strong> $${cargoRespaldo.toFixed(2)} | <strong>Total:</strong> $${montoTotal.toFixed(2)} | <strong>Datos:</strong> ${datoTemporal} GB`;
        this.listaServicio.appendChild(item);
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=vEstudioPlain.js.map