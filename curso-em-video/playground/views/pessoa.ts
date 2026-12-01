// Representação visual da Pessoa da aula 09: um crachá de leitor.
// Mostra um avatar de acordo com o sexo, o nome e a idade.
// O botão "Aniversário" manda `<nome>.fazerAniversario()` para o console do
// playground, para o aluno ver qual método foi chamado.
// Lê os getters `getNome`, `getIdade` e `getSexo`, se existirem. Sem eles, lê os
// atributos `nome`, `idade` e `sexo`: são `private` no TypeScript, mas em JavaScript
// viram propriedades comuns, então a view consegue ler.

import type { ContextoView, View } from "../playground.ts";

export interface PessoaVisivel {
    getNome?: string;
    getIdade?: number;
    getSexo?: string;
    nome?: string;
    idade?: number;
    sexo?: string;
}

const AVATARES: Record<string, string> = { F: "👩", M: "👨" };

// Último contexto de cada crachá, usado pelo botão.
const contextos = new WeakMap<HTMLElement, ContextoView>();

export const nomeDe = (pessoa: PessoaVisivel | undefined): string => String(pessoa?.getNome ?? pessoa?.nome ?? "?");

function trocarTexto(el: HTMLElement, seletor: string, texto: string): void {
    const alvo = el.querySelector(seletor)!;
    if (alvo.textContent !== texto) alvo.textContent = texto;
}

export const pessoaView: View<PessoaVisivel> = {
    criar() {
        const el = document.createElement("article");
        el.className = "pessoa";
        el.innerHTML = `
            <span class="pessoa-avatar" aria-hidden="true"></span>
            <span class="pessoa-identidade">
                <strong class="pessoa-nome"></strong>
                <span class="pessoa-info"></span>
            </span>
            <span class="pessoa-bolo" aria-hidden="true">🎂</span>
            <button type="button" class="pessoa-aniversario">Aniversário</button>
        `;

        el.querySelector(".pessoa-aniversario")!.addEventListener("click", () => {
            const contexto = contextos.get(el);
            if (contexto?.nome) contexto.executar(`${contexto.nome}.fazerAniversario()`);
        });

        return el;
    },

    atualizar(el, pessoa, contexto) {
        contextos.set(el, contexto);

        const idade = Number(pessoa.getIdade ?? pessoa.idade) || 0;
        const sexo = String(pessoa.getSexo ?? pessoa.sexo ?? "").toUpperCase();

        trocarTexto(el, ".pessoa-avatar", AVATARES[sexo] ?? "🧑");
        trocarTexto(el, ".pessoa-nome", nomeDe(pessoa));
        trocarTexto(el, ".pessoa-info", `${idade} ${idade === 1 ? "ano" : "anos"} · ${sexo === "F" ? "Feminino" : sexo === "M" ? "Masculino" : "?"}`);

        // Comemora quando a idade aumenta.
        const anterior = Number(el.dataset.idade);
        if (el.dataset.idade !== undefined && idade > anterior) {
            el.classList.remove("comemorando");
            void el.offsetWidth;
            el.classList.add("comemorando");
        }
        el.dataset.idade = String(idade);

        // Sem variável apontando para a pessoa, não há como chamar o método pelo console.
        el.querySelector<HTMLButtonElement>(".pessoa-aniversario")!.disabled = !contexto.nome;
    },
};
