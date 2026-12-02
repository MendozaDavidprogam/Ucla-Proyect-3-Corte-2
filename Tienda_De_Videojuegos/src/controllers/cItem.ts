import { iItem } from "../interfaces/iItem.js";
import mItem from "../models/mItem.js";
import mJuego from "../models/mJuego.js";
import mMonedas from "../models/mMonedas.js";

export default class cItem {
  private vista: iItem;
  private callback!: (item: mItem | null) => void;

  constructor(vista: iItem) {
    this.vista = vista;
    this.vista.onAceptar(() => this.btAceptarOnClick());
    this.vista.onCancelar(() => this.btCancelarOnClick());
  }

  solicitarItem(callback: (item: mItem | null) => void): void {
    this.callback = callback;
    this.vista.mostrar();
  }

  private btAceptarOnClick(): void {
    let instancia: mItem;
    if (this.vista.tipo === "juego") {
      instancia = new mJuego({
        id: this.vista.id,
        nombre: this.vista.nombre,
        precioBase: this.vista.precioBase,
        gamePass: this.vista.gamePass,
        edicionDeluxe: this.vista.edicionDeluxe,
      });
    } else {
      instancia = new mMonedas({
        id: this.vista.id,
        nombre: this.vista.nombre,
        precioBase: this.vista.precioBase,
      });
    }
    this.vista.ocultar();
    this.callback(instancia);
  }

  private btCancelarOnClick(): void {
    this.vista.ocultar();
    this.callback(null);
  }
}
