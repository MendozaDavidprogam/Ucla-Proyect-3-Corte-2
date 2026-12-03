export interface iServicio {
  get nombreCliente(): string;
  get horasReservadas(): number;
  get tipoServicio(): string;
  get edicionVertical(): boolean;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
  reportarError(mensaje: string): void;
}
