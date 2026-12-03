/*
Ex. 09 — Frete grátis (ex09.js)
O frete é grátis se a compra for de 100 ou mais OU se o cliente for VIP. Senão, mostre “Frete: R$ 15”. 
Teste também com clienteVip = false.
*/

let valorCompra = 80;
let clienteVip = true;

if (valorCompra >= 100 || clienteVip) {
    console.log("Frete grátis");
} else {
    console.log("Frete: R$ 15");
}   