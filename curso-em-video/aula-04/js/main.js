import { ContaBancaria } from "./ContaBancaria.js";

const conta = new ContaBancaria();

console.log(conta.saldo);

conta.depositar(3);

conta.sacar(2);

console.log(conta.saldo);