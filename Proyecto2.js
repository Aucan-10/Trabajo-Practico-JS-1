// PUNTO 2 //
console.log("\n// PUNTO 2 //\n");
let acciones = ["sumar", "restar", "multiplicar", "dividir"];
let n1 = Number(prompt("Ingrese el primer numero: "));
let n2 = Number(prompt("Ingrese el segundo numero: "));
let total;
let accion;
do {
  accion = prompt(
    "Ingrese la accion: \n-sumar \n-restar \n-dividir \n-multiplicar"
  );
} while (!acciones.includes(accion));

if (accion == "sumar") {
  total = n1 + n2;
} else if (accion == "restar") {
  total = n1 - n2;
} else if (accion == "multiplicar") {
  total = n1 * n2;
} else {
  total = n1 / n2;
}
console.log("El resultado es: " + total);
