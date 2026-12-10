export default class vEstudioBootstrap {
    btNuevoServicio;
    listaServicio;
    lblTotalRespaldo;
    lblIngresoTotalEstudio;
    lblPromedioHoraReservada;
    lblNombreClienteMaxDato;
    constructor() {
        this.btNuevoServicio = document.getElementById("body_btNuevoServicio");
        this.listaServicio = document.getElementById("body_listaServicio");
        this.lblTotalRespaldo = document.getElementById("body_lblTotalRespaldo");
        this.lblIngresoTotalEstudio = document.getElementById("body_lblIngresoTotalEstudio");
        this.lblPromedioHoraReservada = document.getElementById("body_lblPromedioHoraReservada");
        this.lblNombreClienteMaxDato = document.getElementById("body_lblNombreClienteMaxDato");
    }
    onNuevaOrden(callback) {
        this.btNuevoServicio.onclick = callback;
    }
    reportar({ totalRespaldo, promedioHoraReservada, ingresoTotalEstudio, auxNombreClienteMaxDato, }) {
        this.lblTotalRespaldo.textContent = `$${totalRespaldo.toFixed(2)}`;
        this.lblIngresoTotalEstudio.textContent = `$${ingresoTotalEstudio.toFixed(2)}`;
        this.lblPromedioHoraReservada.textContent = promedioHoraReservada.toFixed(2);
        this.lblNombreClienteMaxDato.textContent = auxNombreClienteMaxDato;
    }
    reportarServicio({ nombreCliente, datoTemporal, cargoRespaldo, montoTotal }) {
        const item = document.createElement("div");
        item.className = "list-group-item";
        const fila = document.createElement("div");
        fila.className = "row g-0 align-items-center";
        const nombre = document.createElement("div");
        nombre.className = "col-3";
        nombre.textContent = nombreCliente;
        const respaldo = document.createElement("div");
        respaldo.className = "col-3";
        respaldo.textContent = `$${cargoRespaldo.toFixed(2)}`;
        const monto = document.createElement("div");
        monto.className = "col-3";
        monto.textContent = `$${montoTotal.toFixed(2)}`;
        const respaldoTemporal = document.createElement("div");
        respaldoTemporal.className = "col-3";
        respaldoTemporal.textContent = `${datoTemporal} GB`;
        fila.append(nombre, respaldo, monto, respaldoTemporal);
        item.appendChild(fila);
        this.listaServicio.appendChild(item);
    }
}
//# sourceMappingURL=vEstudioBootstrap.js.map