export interface iItem {
  get id(): string;
  get nombre(): string;
  get precioBase(): number;
  get tipo(): "juego" | "monedas";
  get gamePass(): boolean;
  get edicionDeluxe(): boolean;

  mostrar(): void;
  ocultar(): void;

  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}
