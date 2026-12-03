export default class vEstudioBootstrap {
    btNuevoServicio = document.getElementById("body_btNuevoServicio");
    lstServicios = document.getElementById("body_lstServicios");
    lblIngresoTotal = document.getElementById("body_lblIngresoTotal");
    lblPromedioHoras = document.getElementById("body_lblPromedioHoras");
    lblClienteMaxDato = document.getElementById("body_lblClienteMaxDato");
    onNuevoServicio(callback) {
        this.btNuevoServicio.onclick = callback;
    }
    reportar({ nombreCliente, monto, datosGB, ingresoTotal, promedioHoras, nombreClienteMaxDato, }) {
        const linea = document.createElement("div");
        linea.className = "list-group-item";
        linea.textContent = `${nombreCliente} -> Total: $${monto.toFixed(2)} | Datos: ${+datosGB.toFixed(2)} GB`;
        this.lstServicios.appendChild(linea);
        this.lblIngresoTotal.textContent = ingresoTotal.toFixed(2);
        this.lblPromedioHoras.textContent = promedioHoras.toFixed(2);
        this.lblClienteMaxDato.textContent = nombreClienteMaxDato || "—";
    }
}
//# sourceMappingURL=vEstudioBootstrap.js.map