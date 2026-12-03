import mItem from "./mItem.js";

export default class mMonedas extends mItem {
  constructor({
    id,
    nombre,
    precioBase,
  }: {
    id: string;
    nombre: string;
    precioBase: number;
  }) {
    super({ id, nombre, precioBase });
  }

  override montoFinal(): number {
    return super.montoFinal() + 1.2;
  }

  override nubeGB(): number {
    return super.nubeGB() + 0.5;
  }

  override bonoCreditos(): number {
    if (this.precioBase > 20) {
      return this.precioBase * 0.15;
    } else {
      return super.bonoCreditos();
    }
  }
}
