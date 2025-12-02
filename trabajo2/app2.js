import libreria from "prompt-sync";

const leer = libreria();

// Ejercicio 2: Conversor de tiempo
// Un aprendiz registró 7.200 segundos de actividad física. Necesita expresarlos en:
// • Minutos.
// • Horas.
// • Días.

// Requerimiento:
// • Usa una constante para los segundos.
// • Declara variables para almacenar las conversiones.

// La cantidad de segundos que ingrese el usuario
const segundos = parseInt(leer("Ingrese la cantidad de segundos:  "));

// La conversion
let Minutos = (segundos/60).toFixed(3);
let horas = (segundos/3600).toFixed(3);
let dias = (segundos/86400).toFixed(3);

// Imprimiendo resultados
console.log(`Segundos ingresados: ${segundos}\nDias: ${dias} \nHoras: ${horas} \nMinutos: ${Minutos}`);
