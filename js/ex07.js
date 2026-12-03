/*
Ex. 07 — Conceito da prova (ex07.js)
Mostre o conceito: A (9 ou mais), B (7 ou mais), C (5 ou mais) ou D (abaixo de 5).
 Atenção à ordem das condições!
*/

let nota = 7.5;
if (nota >= 9) {
    console.log("Conceito: A");
} else if (nota >= 7) {
    console.log("Conceito: B");
} else if (nota >= 5) {
    console.log("Conceito: C");
} else {
    console.log("Conceito: D");
}