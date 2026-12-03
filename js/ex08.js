/*
Ex. 08 — Como está o tempo? (ex08.js)
Mostre “Frio 🥶” (abaixo de 15), “Agradável 😊” (abaixo de 25) ou “Calor 🥵” (25 ou mais).
 Teste com 10, 20 e 28.
*/
let temperatura = 28;
if (temperatura < 15) {
    console.log("Frio 🥶");
} else if (temperatura < 25) {
    console.log("Agradável 😊");
} else {
    console.log("Calor 🥵");
}