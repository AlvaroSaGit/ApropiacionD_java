import libreria from "prompt-sync";
const leer = libreria();

// Ejercicio 4: Estadísticas de calificaciones
// Un aprendiz obtuvo las siguientes 4 notas: 4.5, 3.8, 2.9 y 4.0.
// Se debe calcular:
// • La suma de las 4 notas.
// • El promedio.
// • El resultado de la siguiente operación:
// (nota1 + nota2) * (nota3 + nota4) / 2;
// Requerimiento:
// • Declara cada nota como constante.
// • Usa variables para la suma, el promedio y el resultado de la expresión.

// Las 4 notas
const nota1 = parseFloat(leer("Ingrese la primera nota: "));
const nota2 = parseFloat(leer("Ingrese la segunda nota: "));
const nota3 = parseFloat(leer("Ingrese la tercera nota: "));
const nota4 = parseFloat(leer("Ingrese la cuarta nota: "));

// Variables para suma, promedio y la expresion
let suma = (nota1 + nota2 + nota3 + nota4);
let promedio = (suma) / 4;
let resultado = (nota1 + nota2) * (nota3 + nota4) / 2;

// Se imprimen los resultados
console.log(`\nLa suma de las 4 notas: ${suma}
  \nEl promedio de las notas: ${promedio}
  \nResultado de la operacion: ${resultado}`);
