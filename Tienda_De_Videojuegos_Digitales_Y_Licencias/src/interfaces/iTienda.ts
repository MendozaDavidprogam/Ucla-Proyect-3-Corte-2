export interface iTienda {
  onNuevoItem(callback: () => void): void;

  listarItem({ detalle }: { detalle: string }): void;

  reportar({
    totalSeguros,
    totalFacturado,
    totalBonos,
    totalNube,
  }: {
    totalSeguros: number;
    totalFacturado: number;
    totalBonos: number;
    totalNube: number;
  }): void;
}
