import mJuego from "../models/mJuego.js";
import mMonedas from "../models/mMonedas.js";
export default class cItem {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCancelar(() => this.btCancelarOnClick());
    }
    solicitarItem(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btAceptarOnClick() {
        let instancia;
        if (this.vista.tipo === "juego") {
            instancia = new mJuego({
                id: this.vista.id,
                nombre: this.vista.nombre,
                precioBase: this.vista.precioBase,
                gamePass: this.vista.gamePass,
                edicionDeluxe: this.vista.edicionDeluxe,
            });
        }
        else {
            instancia = new mMonedas({
                id: this.vista.id,
                nombre: this.vista.nombre,
                precioBase: this.vista.precioBase,
            });
        }
        this.vista.ocultar();
        this.callback(instancia);
    }
    btCancelarOnClick() {
        this.vista.ocultar();
        this.callback(null);
    }
}
//# sourceMappingURL=cItem.js.map