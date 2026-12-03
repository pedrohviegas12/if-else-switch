/*
Ex. 12 — Cardápio da lanchonete (ex12.js)
Use switch para mostrar o lanche e o preço:
 1 = X-Burger (R$ 15), 2 = X-Salada (R$ 18), 3 = X-Bacon (R$ 22).
 Qualquer outro número: “Opção inválida”. Depois, apague um break e veja o que acontece.
*/

let opcao = 2;
switch (opcao) {
    case 1:
        console.log("X-Burger (R$ 15)");
        break;
    case 2:
        console.log("X-Salada (R$ 18)");
        break;
    case 3:
        console.log("X-Bacon (R$ 22)");
        break;
    default:
        console.log("Opção inválida");
}