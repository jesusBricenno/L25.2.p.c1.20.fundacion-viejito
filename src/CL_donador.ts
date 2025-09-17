export default class CL_donador {

    public _nombre: string ="";
    public _dolares: number = 0;
    public _bolivares: number = 0;
    constructor(n: string, d: number, b: number) {
        this.nombre = n
        this.dolares = d
        this.bolivares = b
    }
        
    set nombre(n: string) {
        this._nombre = n
    }
    get nombre(): string {
        return this._nombre
    }
    set dolares(d: number) {
        this._dolares = +d
    }
    get dolares(): number {
        return this._dolares
    }   
    set bolivares(b: number) {
        this._bolivares = +b
    }
    get bolivares(): number {
        return this._bolivares
    }

    totalDolares(){
        return this.dolares + (this.bolivares / 40)
    }
    totalBolivares(){
        return this.bolivares + (this.dolares * 40)
    }

    


}
