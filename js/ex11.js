/*
Ex. 11 — Dia da semana (ex11.js)
Use switch para mostrar o dia da semana: 1 = Domingo, 2 = Segunda-feira... até 7 = Sábado.
 Use default para mostrar “Dia inválido”. Teste também com 9.
*/

let dia = 3;
switch (dia) {
    case 1:
        console.log("Domingo");
        break;
    case 2:
        console.log("Segunda-feira");
        break;
    case 3:
        console.log("Terça-feira");
        break;
    case 4:
        console.log("Quarta-feira");
        break;
    case 5:
        console.log("Quinta-feira");
        break;
    case 6:
        console.log("Sexta-feira");
        break;
    case 7:
        console.log("Sábado");
        break;
    default:
        console.log("Dia inválido");
}   