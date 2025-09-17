/*20. FUNDACIÓN VIEJITOS
La Fundación Viejitos tiene cierta cantidad de dólares y bolívares, y también se sabe la tasa
de cambio. Los donantes traen dólares y bolívares. Se desea saber cuánto total aporta cada
uno, en dólares y bolívares, y también cuánto es el total final en dólares y bolívares, y quién fue
el mejor donador.
Si tomamos una tasa de cambio de $40 por dólar, y los donantes fuesen Sofía con $10 y
Bs.80, Mateo con Bs.600, Elena con $50, y David con $20 y Bs.100, entonces tendríamos el
siguiente resultado:
Sofía aporta $12.00 (Bs.480)
Mateo aporta $15.00 (Bs.600)
Elena aporta $50.00 (Bs.2000)
David aporta $22.50 (Bs.900)
En total se recaudaron $99.50 (Bs.3980)
El mejor donador fue Elena 
*/
import CL_donador from "./CL_donador.js";
import CL_fundacion from "./CL_fundacion.js";

let fundacion = new CL_fundacion()

let donador1 = new CL_donador("Sofia", 10, 80)
let donador2 = new CL_donador("Mateo", 0, 600)
let donador3 = new CL_donador("Elena", 50, 0)
let donador4 = new CL_donador("David", 20, 100)

fundacion.procesarDonador(donador1)
fundacion.procesarDonador(donador2)
fundacion.procesarDonador(donador3)
fundacion.procesarDonador(donador4)

let salida: HTMLElement | null = document.getElementById("salida");
if (salida) {
    salida.innerHTML =
        ` ${donador1.nombre} aporta ${donador1.totalDolares()}  ( bs${donador1.totalBolivares()}) <br>` +
        ` ${donador2.nombre} aporta ${donador2.totalDolares()}  ( bs${donador2.totalBolivares()})  <br>` +
        ` ${donador3.nombre} aporta ${donador3.totalDolares()}  ( bs${donador3.totalBolivares()}) <br>` +
        ` ${donador4.nombre} aporta ${donador4.totalDolares()}  (bs${donador4.totalBolivares()})<br>` +
        ` <br> En total se recaudaron ${fundacion.totalDolares()}$ (bs ${fundacion.totalBolivares()}) <br>` +
        ` El mejor donador fue ${fundacion.mejorDonador()} <br>`
      
} 