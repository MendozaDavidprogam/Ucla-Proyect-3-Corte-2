import mServicio  from "./mServicio.js";
export default class mEstudio {
  private acMontoTotal: number = 0;
  private acRespaldo: number = 0;
  private acHoraReservada: number = 0;
  private cntHora:number= 0;
  private auxNombreCliente: string = "";
  private maxDato: number = 0;

  procesarServicio(s: mServicio): void {
    const montoTotal = s.montoTotal();

    this.acMontoTotal += montoTotal;
    this.acRespaldo += s.cargoRespaldo();
    this.acHoraReservada += s.horaReservada;
    this.cntHora++

    if (this.maxDato < s.respaldoTemporal()) {
      this.maxDato= s.respaldoTemporal();
      this.auxNombreCliente = s.nombreCliente;
    }
  }

  procesarReserva(s: mServicio): void {
    this.procesarServicio(s);
  }

  get ingresoTotalEstudio(): number {
    return this.acMontoTotal;
  }

  get totalRespaldo(): number {
    return this.acRespaldo;
  }

  get promedioHoraReservada():  number {
    if (this.cntHora === 0) return 0
    return this.acHoraReservada/ this.cntHora;
  }

  get nombreClienteMaxDato():string{
    return this.auxNombreCliente;
  }
}
