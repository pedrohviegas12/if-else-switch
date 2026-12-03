/*
Ex. 06 — Faixa etária (ex06.js)
Mostre “Criança” (até 11), “Adolescente” (12 a 17) ou “Adulto” (18 ou mais). Teste com 8, 15 e 30.
*/

let idade = 15;
if (idade <= 11) {
    console.log("Criança");
} else if (idade >= 12 && idade <= 17) {
    console.log("Adolescente");
} else {
    console.log("Adulto");
}