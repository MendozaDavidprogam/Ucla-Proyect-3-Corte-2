import { iEstudio } from "../interfaces/iEstudio.js";

export default class vEstudioBootstrap implements iEstudio {
  private btNuevoServicio = document.getElementById("body_btNuevoServicio") as HTMLButtonElement;
  private lstServicios = document.getElementById("body_lstServicios") as HTMLElement;
  private lblIngresoTotal = document.getElementById("body_lblIngresoTotal") as HTMLElement;
  private lblPromedioHoras = document.getElementById("body_lblPromedioHoras") as HTMLElement;
  private lblClienteMaxDato = document.getElementById("body_lblClienteMaxDato") as HTMLElement;

  onNuevoServicio(callback: () => void): void {
    this.btNuevoServicio.onclick = callback;
  }

  reportar({
    nombreCliente,
    monto,
    datosGB,
    ingresoTotal,
    promedioHoras,
    nombreClienteMaxDato,
  }: Parameters<iEstudio["reportar"]>[0]): void {
    const linea = document.createElement("div");
    linea.className = "list-group-item";
    linea.textContent = `${nombreCliente} -> Total: $${monto.toFixed(2)} | Datos: ${+datosGB.toFixed(2)} GB`;
    this.lstServicios.appendChild(linea);

    this.lblIngresoTotal.textContent = ingresoTotal.toFixed(2);
    this.lblPromedioHoras.textContent = promedioHoras.toFixed(2);
    this.lblClienteMaxDato.textContent = nombreClienteMaxDato || "—";
  }
}
