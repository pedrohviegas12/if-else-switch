/*
Ex. 10 — Ingresso do cinema (ex10.js)
Tem meia-entrada quem tem menos de 18 anos, 60 anos ou mais, OU é estudante. 
Mostre o valor a pagar. Teste também com idade = 30.
*/

let precoIngresso = 40;
let idade = 65;
let ehEstudante = false;
if (idade < 18 || idade >= 60 || ehEstudante) {
    console.log("Meia-entrada: R$ " + precoIngresso / 2);
} else {
    console.log("Inteira: R$ " + precoIngresso);
}