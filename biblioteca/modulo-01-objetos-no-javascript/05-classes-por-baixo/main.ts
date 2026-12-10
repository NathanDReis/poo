import * as pedido from "./Pedido.ts";
import { criarPlayground } from "../../../curso-em-video/playground/playground.ts";

// Tudo o que Pedido.ts exportar (como o enum) fica no console com o mesmo nome.
Object.assign(window, pedido);

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [pedido.Pedido],
    // O segundo arquivo é o JavaScript gerado pelo `npm run build:bib`.
    fontes: ["./Pedido.ts", "../../dist/biblioteca/modulo-01-objetos-no-javascript/05-classes-por-baixo/Pedido.js"],
    exemplos: [
        "const p = new Pedido('Ana')",
        "p.adicionar(50)",
        "p.aplicarDesconto(10)",
        "p.total",
        "p.desconto",
        "p.desconto = 99",
        "p.total",
        "p.#itens",
        "new Pedido('Bia').numero",
        "StatusPedido",
        "Object.keys(p)",
        "Object.getOwnPropertyNames(Pedido.prototype)",
        "typeof Pedido",
        "Pedido('Ana')",
    ],
});
