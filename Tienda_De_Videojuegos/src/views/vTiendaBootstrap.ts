import { iTienda } from "../interfaces/iTienda.js";

export default class vTiendaBootstrap implements iTienda {
  private btNuevoItem: HTMLButtonElement;
  private lstItems: HTMLElement;
  private lblTotalFacturado: HTMLElement;
  private lblTotalBonos: HTMLElement;
  private lblTotalNube: HTMLElement;

  constructor() {
    this.btNuevoItem = document.getElementById("tienda_btNuevoItem") as HTMLButtonElement;
    this.lstItems = document.getElementById("tienda_lstItems") as HTMLElement;
    this.lblTotalFacturado = document.getElementById("tienda_lblTotalFacturado") as HTMLElement;
    this.lblTotalBonos = document.getElementById("tienda_lblTotalBonos") as HTMLElement;
    this.lblTotalNube = document.getElementById("tienda_lblTotalNube") as HTMLElement;
  }

  onNuevoItem(callback: () => void): void {
    this.btNuevoItem.onclick = callback;
  }

  listarItem({ detalle }: { detalle: string }): void {
    const linea = document.createElement("div");
    linea.className = "list-group-item";
    linea.textContent = detalle;
    this.lstItems.appendChild(linea);
  }

  reportar({
    totalFacturado,
    totalBonos,
    totalNube,
  }: {
    totalFacturado: number;
    totalBonos: number;
    totalNube: number;
  }): void {
    this.lblTotalFacturado.textContent = `${totalFacturado.toFixed(2)}`;
    this.lblTotalBonos.textContent = `${totalBonos.toFixed(2)}`;
    this.lblTotalNube.textContent = `${totalNube.toFixed(1)}`;
  }
}
