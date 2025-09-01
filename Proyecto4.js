// PUNTO 4 //
console.log("// PUNTO 4 //");

let numero = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
let ingresado;

do {
  ingresado = parseInt(prompt("\nIngrese un nuevo numero: "));
  intentos += 1;
  if (ingresado < numero) {
    alert("El numero que buscas es MAYOR");
  } else if (ingresado > numero) {
    alert("El numero que buscas es MENOR");
  } else {
    alert("FELICIDADES. Adivinaste el numero en " + intentos + " intentos");
  }
} while (ingresado !== numero);
