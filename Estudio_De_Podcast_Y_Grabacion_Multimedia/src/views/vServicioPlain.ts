import { iServicio } from "../interfaces/iServicio.js";

export default class vServicioPlain implements iServicio {
  private vista: HTMLElement;
  private inNombreCliente: HTMLInputElement;
  private inHoraReservada: HTMLInputElement;
  private selTipoServicio: HTMLSelectElement;
  private chkEdicionVertical: HTMLInputElement;
  private rowEdicionVertical: HTMLElement;
  private btCancelar: HTMLButtonElement;
  private btAceptar: HTMLButtonElement;

  constructor() {
    this.vista = document.getElementById("servicio") as HTMLElement;
    this.inNombreCliente = document.getElementById("ser_NombreCliente") as HTMLInputElement;
    this.inHoraReservada = document.getElementById("ser_HoraReservada") as HTMLInputElement;
    this.selTipoServicio = document.getElementById("ser_selTipo") as HTMLSelectElement;
    this.chkEdicionVertical = document.getElementById("rep_chkEdicionVertical") as HTMLInputElement;
    this.rowEdicionVertical = document.getElementById("rep_rowReciclaje") as HTMLElement;
    this.btCancelar = document.getElementById("ser_btCancelar") as HTMLButtonElement;
    this.btAceptar = document.getElementById("ser_btAceptar") as HTMLButtonElement;

    this.selTipoServicio.onchange = () => this.actualizarCampos();
  }

  private actualizarCampos(): void {
    if (this.selTipoServicio.value === "Grabacion") {
      this.rowEdicionVertical.hidden = false;
    } else {
      this.rowEdicionVertical.hidden = true;
    }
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
    if (this.vista === null) return;
    this.inNombreCliente.value = "";
    this.inHoraReservada.value = "";
    this.selTipoServicio.value = "Estandar";
    this.chkEdicionVertical.checked = false;
    this.actualizarCampos();
    this.vista.hidden = false;
  }

  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
