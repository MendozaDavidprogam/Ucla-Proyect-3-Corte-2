export interface iEstudio {
  onNuevaOrden(callback: () => void): void;
  reportarServicio(reporteServicio: {
    nombreCliente: string;
    datoTemporal: number;
    cargoRespaldo: number;
    montoTotal: number;
  }): void;
  reportar(reporteGerencial: {
    totalRespaldo: number;
    promedioHoraReservada: number;
    ingresoTotalEstudio: number;
    auxNombreClienteMaxDato: string;
  }): void;
}
