import { ContaBancaria } from "./ContaBancaria.ts";
import { criarPlayground } from "../playground/playground.ts";
import { contaBancariaView } from "../playground/views/conta-bancaria.ts";

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [{ classe: ContaBancaria, view: contaBancariaView }],
    fontes: ["./ContaBancaria.ts"],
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
