import { iServicio } from "../interfaces/iServicio.js";

declare var bootstrap: any;

export default class vServicioBootstrap implements iServicio {
  private inNombreCliente: HTMLInputElement;
  private inHoraReservada: HTMLInputElement;
  private selTipoServicio: HTMLSelectElement;
  private chkEdicionVertical: HTMLInputElement;
  private rowEdicionVertical: HTMLElement;
  private btCancelar: HTMLButtonElement;
  private btAceptar: HTMLButtonElement;
  private modal: any;

  constructor() {
    this.inNombreCliente = document.getElementById("ser_NombreCliente") as HTMLInputElement;
    this.inHoraReservada = document.getElementById("ser_HoraReservada") as HTMLInputElement;
    this.selTipoServicio = document.getElementById("ser_selTipo") as HTMLSelectElement;
    this.chkEdicionVertical = document.getElementById("rep_chkEdicionVertical") as HTMLInputElement;
    this.rowEdicionVertical = document.getElementById("rep_rowReciclaje") as HTMLElement;
    this.btCancelar = document.getElementById("ser_btCancelar") as HTMLButtonElement;
    this.btAceptar = document.getElementById("ser_btAceptar") as HTMLButtonElement;
    this.modal = new bootstrap.Modal(document.getElementById("servicio"));

    this.selTipoServicio.onchange = () => this.actualizarCampos();
  }

  private actualizarCampos(): void {
    this.rowEdicionVertical.hidden = this.selTipoServicio.value !== "Grabacion";
  }

  get nombreCliente(): string {
    return this.inNombreCliente.value.trim();
  }

  get horaReservada(): number {
    return +this.inHoraReservada.value;
  }

  get tipoServicio(): string {
    return this.selTipoServicio.value.trim();
  }

  get edicionVertical(): boolean {
    return this.chkEdicionVertical.checked;
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }

  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }

  mostrar(): void {
    this.inNombreCliente.value = "";
    this.inHoraReservada.value = "";
    this.selTipoServicio.value = "Estandar";
    this.chkEdicionVertical.checked = false;
    this.actualizarCampos();
    this.modal.show();
  }

  ocultar(): void {
    this.modal.hide();
  }
}
