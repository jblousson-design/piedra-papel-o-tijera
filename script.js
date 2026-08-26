let userinput;
let cominput;
let pregunta = "si";

while (pregunta === "si") {

    userinput = prompt("piedra, papel o tijera?");
    cominput = Math.floor(Math.random() * 3);

if (userinput === "piedra" && cominput === 0) {
    console.log("Empate");
} else if (userinput === "piedra" && cominput === 1) {
    console.log("Perdiste");
} else if (userinput === "piedra" && cominput === 2) {
    console.log("Ganaste");
}

if (userinput === "papel" && cominput === 0) {
    console.log("Ganaste");
} else if (userinput === "papel" && cominput === 1) {
    console.log("Empate");
} else if (userinput === "papel" && cominput === 2) {
    console.log("Perdiste");
}

if (userinput === "tijera" && cominput === 0) {
    console.log("Perdiste");
} else if (userinput === "tijera" && cominput === 1) {
    console.log("Ganaste");
} else if (userinput === "tijera" && cominput === 2) {
    console.log("Empate");
}

console.log("La computadora eligió: " + cominput);
console.log("Elegiste: " + userinput);
pregunta = prompt("¿Queres seguir jugando?");
}