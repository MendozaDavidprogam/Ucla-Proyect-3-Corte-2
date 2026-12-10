export interface iEstudio {
  onNuevaOrden(callback: () => void): void;
  reportarServicio(reporteServicio: {
    nombreCliente: string;
    datoTemporal: number;
    montoTotal: number;
  }): void;
  reportar(reporteGerencial: {
    promedioHoraReservada: number;
    ingresoTotalEstudio: number;
    auxNombreClienteMaxDato: string;
  }): void;
}
