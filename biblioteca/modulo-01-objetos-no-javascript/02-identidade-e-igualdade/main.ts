import { Produto } from "./Produto.ts";
import { Carrinho } from "./Carrinho.ts";
import { criarPlayground } from "../../../curso-em-video/playground/playground.ts";

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [Produto, Carrinho],
    fontes: ["./Produto.ts", "./Carrinho.ts"],
    exemplos: [
        "const p1 = new Produto('Café', 20)",
        "const p2 = new Produto('Café', 20)",
        "p1 === p2",
        "p1.igual(p2)",
        "new Set([p1, p2]).size",
        "const c1 = new Carrinho()",
        "c1.adicionar(p1)",
        "const c2 = c1",
        "c2.adicionar(p2)",
        "c1.itens.length",
        "c1.itens.push(new Produto('Pão', 1))",
        "c1.itens.length",
        "c1.contem(new Produto('Café', 20))",
        "const c3 = c1.clonar()",
        "c3.adicionar(new Produto('Leite', 6))",
        "c1.itens.length",
        "structuredClone(c1)",
    ],
});
