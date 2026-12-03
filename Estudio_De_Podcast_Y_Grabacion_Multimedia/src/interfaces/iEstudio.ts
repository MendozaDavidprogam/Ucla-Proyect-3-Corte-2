export interface iEstudio {
  onNuevoServicio(callback: () => void): void;
  reportar(datos: {
    nombreCliente: string;
    monto: number;
    datosGB: number;
    ingresoTotal: number;
    promedioHoras: number;
    nombreClienteMaxDato: string;
  }): void;
}
