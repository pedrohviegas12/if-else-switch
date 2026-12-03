/*
Ex. 04 — Qual é o maior? (ex04.js)
Mostre qual dos dois números é o maior. Teste com a = 50 e depois com a = 30: o que acontece quando são iguais?
 Acrescente um else if para mostrar “Os números são iguais”.
*/

let a = 12;
let b = 30;
if (a > b) {
    console.log(`O maior número é ${a}`);
} else if (b > a) {
    console.log(`O maior número é ${b}`);
} else {
    console.log("Os números são iguais");
}