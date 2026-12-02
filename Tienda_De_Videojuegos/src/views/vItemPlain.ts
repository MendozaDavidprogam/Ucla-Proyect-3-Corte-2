import { iItem } from "../interfaces/iItem.js";

export default class vItemPlain implements iItem {
  private vista: HTMLElement;
  private inId: HTMLInputElement;
  private inNombre: HTMLInputElement;
  private inPrecioBase: HTMLInputElement;
  private selTipo: HTMLSelectElement;
  private rowJuego: HTMLElement;
  private chkGamePass: HTMLInputElement;
  private chkEdicionDeluxe: HTMLInputElement;
  private btAceptar: HTMLButtonElement;
  private btCancelar: HTMLButtonElement;

  constructor() {
    this.vista = document.getElementById("item") as HTMLElement;
    this.inId = document.getElementById("item_inId") as HTMLInputElement;
    this.inNombre = document.getElementById("item_inNombre") as HTMLInputElement;
    this.inPrecioBase = document.getElementById("item_inPrecioBase") as HTMLInputElement;
    this.selTipo = document.getElementById("item_selTipo") as HTMLSelectElement;
    this.rowJuego = document.getElementById("item_rowJuego") as HTMLElement;
    this.chkGamePass = document.getElementById("item_chkGamePass") as HTMLInputElement;
    this.chkEdicionDeluxe = document.getElementById("item_chkEdicionDeluxe") as HTMLInputElement;
    this.btAceptar = document.getElementById("item_btAceptar") as HTMLButtonElement;
    this.btCancelar = document.getElementById("item_btCancelar") as HTMLButtonElement;

    this.selTipo.onchange = () => this.actualizarCampos();
  }

  private actualizarCampos(): void {
    const esJuego = this.selTipo.value === "juego";
    this.rowJuego.hidden = !esJuego;
    if (!esJuego) {
      this.chkGamePass.checked = false;
      this.chkEdicionDeluxe.checked = false;
    }
  }

  get id(): string {
    return this.inId.value.trim();
  }

  get nombre(): string {
    return this.inNombre.value.trim();
  }

  get precioBase(): number {
    return +this.inPrecioBase.value;
  }

  get tipo(): "juego" | "monedas" {
    return this.selTipo.value === "juego" ? "juego" : "monedas";
  }

  get gamePass(): boolean {
    return this.chkGamePass.checked;
  }

  get edicionDeluxe(): boolean {
    return this.chkEdicionDeluxe.checked;
  }

  mostrar(): void {
    this.inId.value = "";
    this.inNombre.value = "";
    this.inPrecioBase.value = "";
    this.selTipo.value = "juego";
    this.chkGamePass.checked = false;
    this.chkEdicionDeluxe.checked = false;
    this.actualizarCampos();
    this.vista.hidden = false;
  }

  ocultar(): void {
    this.vista.hidden = true;
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }

  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }
}
