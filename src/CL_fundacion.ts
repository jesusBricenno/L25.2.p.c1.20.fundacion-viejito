import CL_donador from "./CL_donador";
export default class CL_fundacion {
    private acTotalDolares: number = 0;
    private acTotalBolivares: number = 0;
    private mejor: string = "";
    private mayorAporte: number = 0;
    
   constructor(){}

   procesarDonador(donador: CL_donador){
        this.acTotalDolares += donador.totalDolares()
        this.acTotalBolivares += donador.totalBolivares()

        if(donador.totalDolares() > this.mayorAporte){
            this.mayorAporte = donador.totalDolares();
            this.mejor = donador.nombre;
        }


   }

    totalDolares(){
        return this.acTotalDolares
    }

    totalBolivares(){
        return this.acTotalBolivares
    }

    mejorDonador(){
        return this.mejor
    }
}