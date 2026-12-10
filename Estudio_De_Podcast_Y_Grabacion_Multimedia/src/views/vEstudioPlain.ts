import { iEstudio } from "../interfaces/iEstudio.js";

export default class vEstudio implements iEstudio {
  private vista: HTMLElement | null;
  private btNuevaServicio: HTMLButtonElement;
  private listaServicio: HTMLElement;
  private lblIngresoTotalEstudio: HTMLElement;
  private lblPromedioHoraReservada: HTMLElement;
  private lblAuxNombreClienteMaxDato: HTMLElement;

  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevaServicio = document.getElementById("body_btNuevoServicio") as HTMLButtonElement;
    this.listaServicio = document.getElementById("body_listaServicio") as HTMLElement;
    this.lblIngresoTotalEstudio = document.getElementById("body_lblIngresoTotalEstudio") as HTMLElement;
    this.lblPromedioHoraReservada = document.getElementById("body_lblPromedioHoraReservada") as HTMLElement;
    this.lblAuxNombreClienteMaxDato = document.getElementById("body_lblNombreClienteMaxDato") as HTMLElement;
  }

  onNuevaOrden(callback: () => void): void {
    this.btNuevaServicio.onclick = callback;
  }

  reportar({
    promedioHoraReservada,
    ingresoTotalEstudio,
    auxNombreClienteMaxDato,
  }: {
    
    promedioHoraReservada: number;
    ingresoTotalEstudio: number;
    auxNombreClienteMaxDato: string;
  }): void {

    // Actualizar resumen
    this.lblIngresoTotalEstudio.innerHTML = `$${ingresoTotalEstudio.toFixed(2)}`;
    this.lblPromedioHoraReservada.innerHTML = `${promedioHoraReservada.toFixed(2)}h`;
    this.lblAuxNombreClienteMaxDato.innerHTML = auxNombreClienteMaxDato;
  }
  reportarServicio({
    nombreCliente,
    datoTemporal,
    montoTotal
  }:{
    nombreCliente: string;
    datoTemporal: number;
    montoTotal: number;
  })
  {
    // Agregar línea de orden procesada
    const item = document.createElement("div");
    item.innerHTML = `<strong>Cliente:</strong> ${nombreCliente} -->  <strong>Total:</strong> $${montoTotal.toFixed(2)} |  <strong>Datos:</strong> ${datoTemporal} GB >`;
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
