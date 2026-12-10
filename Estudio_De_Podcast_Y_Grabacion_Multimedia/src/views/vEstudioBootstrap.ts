import { iEstudio } from "../interfaces/iEstudio.js";

export default class vEstudioBootstrap implements iEstudio {
  private btNuevoServicio: HTMLButtonElement;
  private listaServicio: HTMLElement;
  private lblTotalRespaldo: HTMLElement;
  private lblIngresoTotalEstudio: HTMLElement;
  private lblPromedioHoraReservada: HTMLElement;
  private lblNombreClienteMaxDato: HTMLElement;

  constructor() {
    this.btNuevoServicio = document.getElementById("body_btNuevoServicio") as HTMLButtonElement;
    this.listaServicio = document.getElementById("body_listaServicio") as HTMLElement;
    this.lblTotalRespaldo = document.getElementById("body_lblTotalRespaldo") as HTMLElement;
    this.lblIngresoTotalEstudio = document.getElementById("body_lblIngresoTotalEstudio") as HTMLElement;
    this.lblPromedioHoraReservada = document.getElementById("body_lblPromedioHoraReservada") as HTMLElement;
    this.lblNombreClienteMaxDato = document.getElementById("body_lblNombreClienteMaxDato") as HTMLElement;
  }

  onNuevaOrden(callback: () => void): void {
    this.btNuevoServicio.onclick = callback;
  }

  reportar({
    totalRespaldo,
    promedioHoraReservada,
    ingresoTotalEstudio,
    auxNombreClienteMaxDato,
  }: {
    totalRespaldo: number;
    promedioHoraReservada: number;
    ingresoTotalEstudio: number;
    auxNombreClienteMaxDato: string;
  }): void {
    this.lblTotalRespaldo.textContent = `$${totalRespaldo.toFixed(2)}`;
    this.lblIngresoTotalEstudio.textContent = `$${ingresoTotalEstudio.toFixed(2)}`;
    this.lblPromedioHoraReservada.textContent = promedioHoraReservada.toFixed(2);
    this.lblNombreClienteMaxDato.textContent = auxNombreClienteMaxDato;
  }
  reportarServicio({
    nombreCliente,
    datoTemporal,
    cargoRespaldo,
    montoTotal }: {
      nombreCliente: string;
      datoTemporal: number;
      cargoRespaldo: number;
      montoTotal: number;
    }) {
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
