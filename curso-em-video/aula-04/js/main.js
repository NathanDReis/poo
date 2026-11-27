import { ContaBancaria } from "./ContaBancaria.js";
import { criarPlayground } from "../../playground/playground.js";
import { contaBancariaView } from "../../playground/views/conta-bancaria.js";

criarPlayground({
    alvo: document.querySelector("#playground"),
    classes: [{ classe: ContaBancaria, view: contaBancariaView }],
    exemplos: [
        "const conta = new ContaBancaria()",
        "conta.saldo",
        "conta.depositar(3)",
        "conta.sacar(2)",
        "conta.sacar(100)",
        "conta.depositar(-5)",
        "conta.#saldo",
        "const outra = conta",
        "conta = null",
        "outra = null",
    ],
});
