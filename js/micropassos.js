/*
1. Escreva um `if` que mostre “Bom dia” se a variável `hora` for menor que 12.
2. Acrescente um `else if` para “Boa tarde” (até 18) e um `else` para “Boa noite”.
3. Teste com valores diferentes de `hora`.
*/

let hora = 10;

if (hora < 12) {
    console.log("Bom dia")
}
else if (hora < 18) {
    console.log("Boa tarde")
}
else {
    console.log("Boa noite")
}

//Monte o exemplo do semáforo com switch e troque a cor.

let cor = "vermelho";

switch (cor) {
    case "vermelho":
        console.log("Pare");
        break;
    case "amarelo":
        console.log("Atenção");
        break;
    case "verde":
        console.log("Siga");
        break;
    default:
        console.log("Cor inválida");
}   
