export default class vServicioBootstrap {
    inNombreCliente = document.getElementById("ser_inNombreCliente");
    inHorasReservadas = document.getElementById("ser_inHorasReservadas");
    selTipoServicio = document.getElementById("ser_selTipoServicio");
    chkEdicionVertical = document.getElementById("ser_chkEdicionVertical");
    rowEdicionVertical = document.getElementById("ser_rowEdicionVertical");
    lblError = document.getElementById("ser_lblError");
    btCancelar = document.getElementById("ser_btCancelar");
    btAceptar = document.getElementById("ser_btAceptar");
    modal;
    constructor() {
        const elementoModal = document.getElementById("servicio");
        this.modal = new bootstrap.Modal(elementoModal, { backdrop: "static", keyboard: false });
        this.selTipoServicio.onchange = () => this.actualizarCampos();
    }
    actualizarCampos() {
        this.rowEdicionVertical.hidden = this.selTipoServicio.value !== "video";
    }
    get nombreCliente() {
        return this.inNombreCliente.value.trim();
    }
    get horasReservadas() {
        return this.inHorasReservadas.valueAsNumber;
    }
    get tipoServicio() {
        return this.selTipoServicio.value;
    }
    get edicionVertical() {
        return this.chkEdicionVertical.checked;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    reportarError(mensaje) {
        this.lblError.textContent = mensaje;
        this.lblError.hidden = false;
    }
    mostrar() {
        this.inNombreCliente.value = "";
        this.inHorasReservadas.value = "";
        this.selTipoServicio.value = "estandar";
        this.chkEdicionVertical.checked = false;
        this.lblError.textContent = "";
        this.lblError.hidden = true;
        this.actualizarCampos();
        this.modal.show();
    }
    ocultar() {
        this.modal.hide();
    }
}
//# sourceMappingURL=vServicioBootstrap.js.map