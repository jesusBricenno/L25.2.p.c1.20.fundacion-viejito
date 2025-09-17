export default class CL_donador {
    constructor(n, d, b) {
        this._nombre = "";
        this._dolares = 0;
        this._bolivares = 0;
        this.nombre = n;
        this.dolares = d;
        this.bolivares = b;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set dolares(d) {
        this._dolares = +d;
    }
    get dolares() {
        return this._dolares;
    }
    set bolivares(b) {
        this._bolivares = +b;
    }
    get bolivares() {
        return this._bolivares;
    }
    totalDolares() {
        return this.dolares + (this.bolivares / 40);
    }
    totalBolivares() {
        return this.bolivares + (this.dolares * 40);
    }
}
