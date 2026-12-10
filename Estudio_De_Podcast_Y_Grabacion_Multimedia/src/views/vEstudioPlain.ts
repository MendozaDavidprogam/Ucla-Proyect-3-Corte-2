import { iEstudio } from "../interfaces/iEstudio.js";

export default class vEstudio implements iEstudio {
  private vista: HTMLElement | null;
  private btNuevaServicio: HTMLButtonElement;
  private listaServicio: HTMLElement;
  private lblTotalRespaldo: HTMLElement;
  private lblIngresoTotalEstudio: HTMLElement;
  private lblPromedioHoraReservada: HTMLElement;
  private lblAuxNombreClienteMaxDato: HTMLElement;

  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevaServicio = document.getElementById("body_btNuevoServicio") as HTMLButtonElement;
    this.listaServicio = document.getElementById("body_listaServicio") as HTMLElement;
    this.lblTotalRespaldo = document.getElementById("body_lblTotalRespaldo") as HTMLElement;
    this.lblIngresoTotalEstudio = document.getElementById("body_lblIngresoTotalEstudio") as HTMLElement;
    this.lblPromedioHoraReservada = document.getElementById("body_lblPromedioHoraReservada") as HTMLElement;
    this.lblAuxNombreClienteMaxDato = document.getElementById("body_lblNombreClienteMaxDato") as HTMLElement;
  }

  onNuevaOrden(callback: () => void): void {
    this.btNuevaServicio.onclick = callback;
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

    // Actualizar resumen
    this.lblTotalRespaldo.innerHTML = `$${totalRespaldo.toFixed(2)}`;
    this.lblIngresoTotalEstudio.innerHTML = `$${ingresoTotalEstudio.toFixed(2)}`;
    this.lblPromedioHoraReservada.innerHTML = `${promedioHoraReservada.toFixed(2)}h`;
    this.lblAuxNombreClienteMaxDato.innerHTML = auxNombreClienteMaxDato;
  }
  reportarServicio({
    nombreCliente,
    datoTemporal,
    cargoRespaldo,
    montoTotal
  }:{
    nombreCliente: string;
    datoTemporal: number;
    cargoRespaldo: number;
    montoTotal: number;
  })
  {
    const item = document.createElement("div");
    item.innerHTML = `<strong>Cliente:</strong> ${nombreCliente} -->  <strong>Respaldo:</strong> $${cargoRespaldo.toFixed(2)} | <strong>Total:</strong> $${montoTotal.toFixed(2)} | <strong>Datos:</strong> ${datoTemporal} GB`;
    this.listaServicio.appendChild(item);
  }

  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }

  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
