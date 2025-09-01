// PUNTO 5 //
console.log("// PUNTO 5 //");

let carrito = [];
let producto;
let precio;
let accion;
let total = 0;
let acciones = ["agregar", "pagar", "vaciar"];
do {
  do {
    accion = prompt(
      "Ingrese la accion a realizar: \n-> pagar - Finalizar a compra \n-> vaciar - Eliminar todos los productos actuales que contiene el carrito \n-> agregar - Ingresar otro producto y su precio al carrito"
    );
  } while (!acciones.includes(accion));
  switch (accion) {
    case "agregar":
      producto = prompt("Ingrese un producto: ");
      precio = parseFloat(prompt("Ingrese su precio: "));
      carrito.push({ producto, precio });
      break;
    case "pagar":
      total = carrito.reduce((suma, item) => suma + item.precio, 0);
      console.log("El total es: $" + total);
      break;
    case "vaciar":
      carrito = [];
      break;
  }
} while (accion !== "pagar");
