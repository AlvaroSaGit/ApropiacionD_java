import libreria from "prompt-sync";

const leer = libreria();

// Ejercicio 3: Producción de una fábrica
// Una máquina produce 250 piezas por hora.
// En 8 horas de trabajo se necesita calcular:
// • El total de piezas fabricadas.
// • Cuántas cajas de 12 piezas se llenan.
// • Cuántas piezas quedan sueltas.
// Requerimiento:
// • Usa constantes para la producción por hora, las horas trabajadas y la capacidad
// de las cajas.
// • Usa variables para el total de piezas, cajas llenas y piezas sobrantes.

// produccion por hora
const produccion_hora = parseInt(leer("Ingrese la produccion de piezas por hora: "));
// horas trabajadas
const horas_trabajadas = 8;
// capacidad de las cajas
const capacidad_caja = 12;

// Total piezas
let total_piezas = produccion_hora * horas_trabajadas;
// cajas de 12 piezas llenas
let cajas_llenas = total_piezas / capacidad_caja;
// piezas sobrantes
let piezas_sobrantes = total_piezas % capacidad_caja;

// imprimiendo resultados
console.log(`El total de piezas fabricadas: ${total_piezas}`);
console.log(`El total de cajas (${capacidad_caja} piezas) llenas: ${cajas_llenas}`);
console.log(`Cantidad de piezas que quedan sueltas: ${piezas_sobrantes}`);