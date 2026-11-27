import { ContaBanco } from "./ContaBanco.js";
import { criarPlayground } from "../../playground/playground.js";
import { contaBancoView } from "../../playground/views/conta-banco.js";

criarPlayground({
    alvo: document.querySelector("#playground"),
    classes: [{ classe: ContaBanco, view: contaBancoView }],
    exemplos: [
        "const p1 = new ContaBanco()",
        "p1.dono = 'Jubileu'",
        "p1.abrirConta('CC')",
        "p1.abrirConta('CP')",
        "p1.pagarMensal()",
        "p1.fecharConta()",
        "p1.sacar(10)",
        "p1.sacar(2)",
        "p1.depositar(10)",
        "const p2 = new ContaBanco(); p2.dono = 'Creuza'; p2.abrirConta('CP')",
        "p2.sacar(1000)",
    ],
});
