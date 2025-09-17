export default class CL_fundacion {
    constructor() {
        this.acTotalDolares = 0;
        this.acTotalBolivares = 0;
        this.mejor = "";
        this.mayorAporte = 0;
    }
    procesarDonador(donador) {
        this.acTotalDolares += donador.totalDolares();
        this.acTotalBolivares += donador.totalBolivares();
        if (donador.totalDolares() > this.mayorAporte) {
            this.mayorAporte = donador.totalDolares();
            this.mejor = donador.nombre;
        }
    }
    totalDolares() {
        return this.acTotalDolares;
    }
    totalBolivares() {
        return this.acTotalBolivares;
    }
    mejorDonador() {
        return this.mejor;
    }
}
