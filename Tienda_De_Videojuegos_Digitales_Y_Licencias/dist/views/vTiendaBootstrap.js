export default class vTiendaBootstrap {
    btNuevoItem;
    lstItems;
    lblTotalSeguros;
    lblTotalFacturado;
    lblTotalBonos;
    lblTotalNube;
    constructor() {
        this.btNuevoItem = document.getElementById("tienda_btNuevoItem");
        this.lstItems = document.getElementById("tienda_lstItems");
        this.lblTotalSeguros = document.getElementById("tienda_lblTotalSeguros");
        this.lblTotalFacturado = document.getElementById("tienda_lblTotalFacturado");
        this.lblTotalBonos = document.getElementById("tienda_lblTotalBonos");
        this.lblTotalNube = document.getElementById("tienda_lblTotalNube");
    }
    onNuevoItem(callback) {
        this.btNuevoItem.onclick = callback;
    }
    listarItem({ detalle }) {
        const linea = document.createElement("div");
        linea.className = "list-group-item";
        linea.textContent = detalle;
        this.lstItems.appendChild(linea);
    }
    reportar({ totalSeguros, totalFacturado, totalBonos, totalNube, }) {
        this.lblTotalSeguros.textContent = `${totalSeguros.toFixed(2)}`;
        this.lblTotalFacturado.textContent = `${totalFacturado.toFixed(2)}`;
        this.lblTotalBonos.textContent = `${totalBonos.toFixed(2)}`;
        this.lblTotalNube.textContent = `${totalNube.toFixed(1)}`;
    }
}
//# sourceMappingURL=vTiendaBootstrap.js.map