export default class vServicioBootstrap {
    inNombreCliente;
    inHoraReservada;
    selTipoServicio;
    chkEdicionVertical;
    rowEdicionVertical;
    btCancelar;
    btAceptar;
    modal;
    constructor() {
        this.inNombreCliente = document.getElementById("ser_NombreCliente");
        this.inHoraReservada = document.getElementById("ser_HoraReservada");
        this.selTipoServicio = document.getElementById("ser_selTipo");
        this.chkEdicionVertical = document.getElementById("rep_chkEdicionVertical");
        this.rowEdicionVertical = document.getElementById("rep_rowReciclaje");
        this.btCancelar = document.getElementById("ser_btCancelar");
        this.btAceptar = document.getElementById("ser_btAceptar");
        this.modal = new bootstrap.Modal(document.getElementById("servicio"));
        this.selTipoServicio.onchange = () => this.actualizarCampos();
    }
    actualizarCampos() {
        this.rowEdicionVertical.hidden = this.selTipoServicio.value !== "Grabacion";
    }
    get nombreCliente() {
        return this.inNombreCliente.value.trim();
    }
    get horaReservada() {
        return +this.inHoraReservada.value;
    }
    get tipoServicio() {
        return this.selTipoServicio.value.trim();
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
    mostrar() {
        this.inNombreCliente.value = "";
        this.inHoraReservada.value = "";
        this.selTipoServicio.value = "Estandar";
        this.chkEdicionVertical.checked = false;
        this.actualizarCampos();
        this.modal.show();
    }
    ocultar() {
        this.modal.hide();
    }
}
//# sourceMappingURL=vServicioBootstrap.js.map