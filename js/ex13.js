/*
Ex. 13 (ex13.js)
Use switch na variável operacao para fazer a conta certa ("+", "-", "*", "/"). 
No caso da divisão, use um if dentro do case: se b for 0, mostre “Não dá para dividir por zero!”.
 Use default para “Operação inválida”.
 Teste também com operacao = "/" e b = 0:
*/
let a = 10;
let b = 4;
let operacao = "*";
switch (operacao) {
    case "+":
        console.log(`${a} + ${b} = ${a + b}`);
        break;
    case "-":
        console.log(`${a} - ${b} = ${a - b}`);
        break;
    case "*":
        console.log(`${a} * ${b} = ${a * b}`);
        break;
    case "/":
        if (b === 0) {
            console.log("Não dá para dividir por zero!");
        } else {
            console.log(`${a} / ${b} = ${a / b}`);
        }
        break;
    default:
        console.log("Operação inválida");
}