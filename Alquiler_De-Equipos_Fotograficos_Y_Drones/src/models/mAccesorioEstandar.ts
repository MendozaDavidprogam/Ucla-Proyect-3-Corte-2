import { mPrestamoEquipo } from "./mPrestamoEquipo.js";

export class mAccesorioEstandar extends mPrestamoEquipo {
  constructor(codigo: string, diaAlquiler: number) {
    super(codigo, diaAlquiler);
  }

  override tarifaDiaria(): number {
    return 4.0;
  }

  override porcentajeBaseDeposito(): number {
    return 0.2;
  }
}