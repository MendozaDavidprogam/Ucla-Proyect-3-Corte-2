export default class vServicioPlain {
    vista;
    inNombreCliente;
    inHoraReservada;
    selTipoServicio;
    chkEdicionVertical;
    rowEdicionVertical;
    btCancelar;
    btAceptar;
    constructor() {
        this.vista = document.getElementById("servicio");
        this.inNombreCliente = document.getElementById("ser_NombreCliente");
        this.inHoraReservada = document.getElementById("ser_HoraReservada");
        this.selTipoServicio = document.getElementById("ser_selTipo");
        this.chkEdicionVertical = document.getElementById("rep_chkEdicionVertical");
        this.rowEdicionVertical = document.getElementById("rep_rowReciclaje");
        this.btCancelar = document.getElementById("ser_btCancelar");
        this.btAceptar = document.getElementById("ser_btAceptar");
        this.selTipoServicio.onchange = () => this.actualizarCampos();
    }
    actualizarCampos() {
        if (this.selTipoServicio.value === "Grabacion") {
            this.rowEdicionVertical.hidden = false;
        }
        else {
            this.rowEdicionVertical.hidden = true;
        }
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
        if (this.vista === null)
            return;
        this.inNombreCliente.value = "";
        this.inHoraReservada.value = "";
        this.selTipoServicio.value = "Estandar";
        this.chkEdicionVertical.checked = false;
        this.actualizarCampos();
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=vServicioPlain.js.map