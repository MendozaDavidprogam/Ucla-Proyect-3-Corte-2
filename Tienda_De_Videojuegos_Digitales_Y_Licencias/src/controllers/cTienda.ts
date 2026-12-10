import mTienda from "../models/mTienda.js";
import { iTienda } from "../interfaces/iTienda.js";
import cItem from "./cItem.js";

export default class cTienda {
  private mTienda: mTienda = new mTienda();
  private vTienda: iTienda;
  private cItem: cItem;

  constructor(vistaTienda: iTienda, controladorItem: cItem) {
    this.vTienda = vistaTienda;
    this.cItem = controladorItem;

    this.vTienda.onNuevoItem(() => this.procesar1Item());
  }

  private procesar1Item(): void {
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
