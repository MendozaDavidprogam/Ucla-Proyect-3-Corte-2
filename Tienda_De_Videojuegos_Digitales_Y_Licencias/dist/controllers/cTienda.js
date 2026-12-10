import mTienda from "../models/mTienda.js";
export default class cTienda {
    mTienda = new mTienda();
    vTienda;
    cItem;
    constructor(vistaTienda, controladorItem) {
        this.vTienda = vistaTienda;
        this.cItem = controladorItem;
        this.vTienda.onNuevoItem(() => this.procesar1Item());
    }
    procesar1Item() {
        this.cItem.solicitarItem((item) => {
            if (item !== null) {
                this.mTienda.procesarItem(item);
                this.vTienda.listarItem({ detalle: item.reportar() });
                this.vTienda.reportar({
                    totalSeguros: this.mTienda.totalSeguros(),
                    totalFacturado: this.mTienda.totalFacturado(),
                    totalBonos: this.mTienda.totalBonos(),
                    totalNube: this.mTienda.totalNube(),
                });
            }
        });
    }
}
//# sourceMappingURL=cTienda.js.map