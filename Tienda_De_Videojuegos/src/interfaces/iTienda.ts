export interface iTienda {
  onNuevoItem(callback: () => void): void;

  listarItem({ detalle }: { detalle: string }): void;

  reportar({
    totalFacturado,
    totalBonos,
    totalNube,
  }: {
    totalFacturado: number;
    totalBonos: number;
    totalNube: number;
  }): void;
}
