// PUNTO 1 //
console.log("\n// PUNTO 1 //\n");
let jugada_usuario;
let jugadas = ["piedra", "papel", "tijera"];
do {
  jugada_usuario = prompt("Ingrese su jugada \n-piedra \n-papel \n-tijera ");
} while (!jugadas.includes(jugada_usuario));
let jugada_pc = jugadas[Math.floor(Math.random() * 3)];
if (jugada_pc == 1) {
  jugada_pc = "piedra";
} else if (jugada_pc == 2) {
  jugada_pc = "papel";
} else {
  jugada_pc = "tijera";
}

if (jugada_usuario == "piedra") {
  if (jugada_pc == "piedra") {
    console.log("EMPATE");
  } else if (jugada_pc == "papel") {
    console.log("PERDISTE");
  } else {
    console.log("GANASTE");
  }
} else if (jugada_usuario == "papel") {
  if (jugada_pc == "piedra") {
    console.log("GANASTE");
  } else if (jugada_pc == "papel") {
    console.log("EMPATE");
  } else {
    console.log("PERDISTE");
  }
} else {
  if (jugada_pc == "tijera") {
    console.log("EMPATE");
  } else if (jugada_pc == "papel") {
    console.log("GANASTE");
  } else {
    console.log("PERDISTE");
  }
}
console.log("Tu jugada: " + jugada_usuario + "\nJugada PC: " + jugada_pc);
