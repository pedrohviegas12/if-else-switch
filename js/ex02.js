/*
Ex. 02 — Aprovado ou reprovado (ex02.js)
Calcule a média. Se for maior ou igual a 6, mostre “Aprovado! 🎉”; senão, “Reprovado.”. Teste também com nota1 = 7.
*/

let nota1 = 5;
let nota2 = 6.5;
let media = (nota1 + nota2) / 2;

if (media >= 6) {
    console.log(`media: ${media} - Aprovado`);
} else {
    console.log(`media: ${media} - Reprovado.`);
}