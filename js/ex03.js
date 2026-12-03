/*
Ex. 03 — Senha do sistema (ex03.js)
Compare as duas senhas com ===. Se forem iguais, mostre “Acesso liberado”; senão, “Senha incorreta”.
*/

let senhacorreta = "senai123";
let senhadigitada = "senai321";

if (senhacorreta === senhadigitada) {
    console.log("senha correta");
} else {
    console.log("Senha incorreta");
}