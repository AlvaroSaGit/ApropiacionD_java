import libreria from 'prompt-sync';


// Ejercico 1: Calculadora de gastos de viaje
// Un grupo de amigos realiza un viaje con los siguientes costos fijos:
// • Transporte: $120.000
// • Alojamiento: $200.000
// • Alimentación: $150.000
// El total debe dividirse en partes iguales entre 4 personas. Además, cada persona
// entregará $130.000 y se debe calcular el sobrante.

// Requerimiento:
// • Usa constantes para los costos y la cantidad de personas.
// • Usa variables para el total, el aporte individual y el sobrante.


const leer = libreria();

// Ejemplo 130000
const coste_Persona = parseInt(leer("Ingrese el coste de cada persona: "));

// personas 4, el coste de personas para tener el dinero total
const personas = 4;
const dinero = coste_Persona * personas;

// constante de costos fijos
const transporte = 120000;
const alojamiento = 200000;
const alimentacion = 150000;

// total de costos fijos
let total = (transporte + alojamiento + alimentacion);

// aporte individual para cubrir los costos fijos
let total_partes = total / personas;

// dinero sobrante
let dinero_sobrante = total - dinero;

// imprimiendo resultados
console.log(`El total a pagar por costes fijos ${total}
  \nEl total de cada uno para cubrir costes fijos: ${total_partes}
  \nDinero Sobrante: ${dinero_sobrante}`);

