import { ListaDeTarefas } from "./ListaDeTarefas.ts";
import * as procedural from "./tarefas.ts";
import { criarPlayground } from "../../../curso-em-video/playground/playground.ts";

// As funções exportadas por tarefas.ts ficam no console com o mesmo nome.
Object.assign(window, procedural);

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [ListaDeTarefas],
    fontes: ["./tarefas.ts", "./ListaDeTarefas.ts"],
    exemplos: [
        "const dados = criarLista()",
        "adicionar(dados, 'Ler sobre paradigmas')",
        "adicionar(dados, '')",
        "concluir(dados, 0)",
        "pendentes(dados)",
        "dados.push({ titulo: '', feita: false })",
        "const lista = new ListaDeTarefas()",
        "lista.adicionar('Ler sobre paradigmas')",
        "lista.adicionar('')",
        "lista.concluir(0)",
        "lista.concluir(9)",
        "lista.pendentes",
    ],
});
