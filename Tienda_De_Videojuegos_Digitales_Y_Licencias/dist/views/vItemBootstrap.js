export default class vItemBootstrap {
    vista;
    inId;
    inNombre;
    inPrecioBase;
    selTipo;
    rowJuego;
    chkGamePass;
    chkEdicionDeluxe;
    btAceptar;
    btCancelar;
    constructor() {
        this.vista = new bootstrap.Modal(document.getElementById("item"), {
            backdrop: "static",
            keyboard: false,
        });
        this.inId = document.getElementById("item_inId");
        this.inNombre = document.getElementById("item_inNombre");
        this.inPrecioBase = document.getElementById("item_inPrecioBase");
        this.selTipo = document.getElementById("item_selTipo");
        this.rowJuego = document.getElementById("item_rowJuego");
        this.chkGamePass = document.getElementById("item_chkGamePass");
        this.chkEdicionDeluxe = document.getElementById("item_chkEdicionDeluxe");
        this.btAceptar = document.getElementById("item_btAceptar");
        this.btCancelar = document.getElementById("item_btCancelar");
        this.selTipo.onchange = () => this.actualizarCampos();
    }
    actualizarCampos() {
        const esJuego = this.selTipo.value === "juego";
        this.rowJuego.hidden = !esJuego;
        if (!esJuego) {
            this.chkGamePass.checked = false;
            this.chkEdicionDeluxe.checked = false;
        }
    }
    get id() {
        return this.inId.value.trim();
    }
    get nombre() {
        return this.inNombre.value.trim();
    }
    get precioBase() {
        return +this.inPrecioBase.value;
    }
    get tipo() {
        return this.selTipo.value === "juego" ? "juego" : "monedas";
    }
    get gamePass() {
        return this.chkGamePass.checked;
    }
    get edicionDeluxe() {
        return this.chkEdicionDeluxe.checked;
    }
    mostrar() {
        this.inId.value = "";
        this.inNombre.value = "";
        this.inPrecioBase.value = "";
        this.selTipo.value = "juego";
        this.chkGamePass.checked = false;
        this.chkEdicionDeluxe.checked = false;
        this.actualizarCampos();
        this.vista.show();
    }
    ocultar() {
        this.vista.hide();
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
}
//# sourceMappingURL=vItemBootstrap.js.map