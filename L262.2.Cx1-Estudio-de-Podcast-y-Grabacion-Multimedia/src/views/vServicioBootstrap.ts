import { iServicio } from "../interfaces/iServicio.js";

declare const bootstrap: {
  Modal: new (
    elemento: HTMLElement,
    opciones?: { backdrop?: boolean | "static"; keyboard?: boolean },
  ) => { show(): void; hide(): void };
};

export default class vServicioBootstrap implements iServicio {
  private inNombreCliente = document.getElementById("ser_inNombreCliente") as HTMLInputElement;
  private inHorasReservadas = document.getElementById("ser_inHorasReservadas") as HTMLInputElement;
  private selTipoServicio = document.getElementById("ser_selTipoServicio") as HTMLSelectElement;
  private chkEdicionVertical = document.getElementById("ser_chkEdicionVertical") as HTMLInputElement;
  private rowEdicionVertical = document.getElementById("ser_rowEdicionVertical") as HTMLElement;
  private lblError = document.getElementById("ser_lblError") as HTMLElement;
  private btCancelar = document.getElementById("ser_btCancelar") as HTMLButtonElement;
  private btAceptar = document.getElementById("ser_btAceptar") as HTMLButtonElement;
  private modal: InstanceType<typeof bootstrap.Modal>;

  constructor() {
    const elementoModal = document.getElementById("servicio") as HTMLElement;
    this.modal = new bootstrap.Modal(elementoModal, { backdrop: "static", keyboard: false });
    this.selTipoServicio.onchange = () => this.actualizarCampos();
  }

  private actualizarCampos(): void {
    this.rowEdicionVertical.hidden = this.selTipoServicio.value !== "video";
  }

  get nombreCliente(): string {
    return this.inNombreCliente.value.trim();
  }

  get horasReservadas(): number {
    return this.inHorasReservadas.valueAsNumber;
  }

  get tipoServicio(): string {
    return this.selTipoServicio.value;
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

  reportarError(mensaje: string): void {
    this.lblError.textContent = mensaje;
    this.lblError.hidden = false;
  }

  mostrar(): void {
    this.inNombreCliente.value = "";
    this.inHorasReservadas.value = "";
    this.selTipoServicio.value = "estandar";
    this.chkEdicionVertical.checked = false;
    this.lblError.textContent = "";
    this.lblError.hidden = true;
    this.actualizarCampos();
    this.modal.show();
  }

  ocultar(): void {
    this.modal.hide();
  }
}
