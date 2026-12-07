// Representação visual da Visualizacao (projeto da aula 15): um ingresso que liga um
// Gafanhoto (espectador) a um Video (filme). Mostra quem assistiu, o que assistiu e os
// números atuais do vídeo. É agregação: o gafanhoto e o vídeo existem fora da
// visualização, então as fichas deles no palco também mudam quando ela age sobre eles.
//
// Lê `espectador` e `filme`. Do espectador, usa o nome e o sexo. Do filme, o título,
// as visualizações e a avaliação.
//
// Embaixo, uma linha para cada assinatura de `avaliar()` (sobrecarga):
//   avaliar()                             nota padrão
//   avaliar(nota: number)                 nota de 0 a 10
//   avaliar(nota: { percentual: number }) quanto do vídeo foi assistido, de 0 a 100
// Cada linha mostra a chamada que será feita e a roda no console do playground.
// Valores fora da faixa passam: o erro que a classe lança aparece no console.

import type { ContextoView, View } from "../playground.ts";
import { nomeDe, type PessoaVisivel } from "./pessoa.ts";
import type { VideoVisivel } from "./video.ts";

export interface VisualizacaoVisivel {
    espectador?: PessoaVisivel;
    filme?: VideoVisivel;
}

interface Assinatura {
    assinatura: string;
    campos: string;
    // Monta a chamada sem o nome da variável, ex.: "avaliar(8)".
    // Devolve null quando o campo está vazio.
    chamada(form: HTMLFormElement): string | null;
}

function numero(form: HTMLFormElement, nome: string): number | null {
    const valor = (form.elements.namedItem(nome) as HTMLInputElement).valueAsNumber;
    return Number.isFinite(valor) ? valor : null;
}

const ASSINATURAS: Assinatura[] = [
    {
        assinatura: "avaliar()",
        campos: `<span class="visualizacao-dica">nota padrão</span>`,
        chamada: () => "avaliar()",
    },
    {
        assinatura: "avaliar(nota: number)",
        campos: `
            <span class="visualizacao-par">
                <input name="nota" type="number" min="0" max="10" step="0.5" value="8" aria-label="Nota">
                <span aria-hidden="true">de 0 a 10</span>
            </span>
        `,
        chamada: (form) => {
            const nota = numero(form, "nota");
            return nota === null ? null : `avaliar(${nota})`;
        },
    },
    {
        assinatura: "avaliar(nota: { percentual: number })",
        campos: `
            <span class="visualizacao-par">
                <input name="percentual" type="number" min="0" max="100" value="75" aria-label="Percentual assistido">
                <span aria-hidden="true">% assistido</span>
            </span>
        `,
        chamada: (form) => {
            const percentual = numero(form, "percentual");
            return percentual === null ? null : `avaliar({ percentual: ${percentual} })`;
        },
    },
];

const AVATARES: Record<string, string> = { F: "👩", M: "👨" };

// Último contexto de cada ingresso (nome da variável e como rodar comandos).
const contextos = new WeakMap<HTMLElement, ContextoView>();

const valor = (n: unknown): number => Number(n) || 0;

function trocarTexto(el: HTMLElement, seletor: string, texto: string): void {
    const alvo = el.querySelector(seletor)!;
    if (alvo.textContent !== texto) alvo.textContent = texto;
}

// Reinicia uma animação de CSS trocando a classe.
function animar(el: HTMLElement, classe: string): void {
    el.classList.remove(classe);
    void el.offsetWidth;
    el.classList.add(classe);
}

// Atualiza a prévia e o botão de uma linha conforme o campo e o nome da variável.
function atualizarLinha(form: HTMLFormElement, item: Assinatura, nome: string | undefined): void {
    const chamada = item.chamada(form);
    const texto = chamada ? `${nome ?? "?"}.${chamada}` : "Preencha o campo";
    const previa = form.querySelector<HTMLElement>(".visualizacao-chamada")!;
    if (previa.textContent !== texto) previa.textContent = texto;

    form.querySelector<HTMLButtonElement>("button")!.disabled = !chamada || !nome;
    form.querySelectorAll("input").forEach((entrada) => {
        entrada.disabled = !nome;
    });
}

export const visualizacaoView: View<VisualizacaoVisivel> = {
    criar() {
        const el = document.createElement("article");
        el.className = "visualizacao";
        el.innerHTML = `
            <div class="visualizacao-par-objetos">
                <span class="visualizacao-avatar" aria-hidden="true"></span>
                <span class="visualizacao-seta" aria-hidden="true">assistiu</span>
                <span class="visualizacao-filme-icone" aria-hidden="true">🎬</span>
            </div>
            <div class="visualizacao-dados">
                <strong class="visualizacao-espectador"></strong>
                <span class="visualizacao-filme"></span>
            </div>
            <div class="visualizacao-numeros">
                <span data-numero="views"></span>
                <span data-numero="avaliacao"></span>
            </div>
            <div class="visualizacao-avaliar"></div>
        `;

        const caixa = el.querySelector(".visualizacao-avaliar")!;
        for (const item of ASSINATURAS) {
            const form = document.createElement("form");
            form.className = "visualizacao-linha";
            form.innerHTML = `
                <code class="visualizacao-assinatura">${item.assinatura}</code>
                <span class="visualizacao-campos">${item.campos}</span>
                <button type="submit">Avaliar</button>
                <code class="visualizacao-chamada"></code>
            `;

            form.addEventListener("input", () => atualizarLinha(form, item, contextos.get(el)?.nome));
            form.addEventListener("submit", (evento) => {
                evento.preventDefault();
                const contexto = contextos.get(el);
                const chamada = item.chamada(form);
                if (contexto?.nome && chamada) contexto.executar(`${contexto.nome}.${chamada}`);
            });

            caixa.append(form);
        }

        return el;
    },

    atualizar(el, visualizacao, contexto) {
        contextos.set(el, contexto);

        const espectador = visualizacao.espectador;
        const filme = visualizacao.filme;
        const sexo = String(espectador?.sexo ?? "").toUpperCase();
        const titulo = String(filme?.titulo ?? "?");
        const views = valor(filme?.views);
        const avaliacao = valor(filme?.avaliacao);

        trocarTexto(el, ".visualizacao-avatar", AVATARES[sexo] ?? "🧑");
        trocarTexto(el, ".visualizacao-espectador", espectador ? nomeDe(espectador) : "Sem espectador");
        trocarTexto(el, ".visualizacao-filme", `assistiu a "${titulo}"`);

        // Os números são do vídeo: mudam aqui e na ficha dele ao mesmo tempo.
        const textos: Record<string, string> = {
            views: `👁 ${views.toLocaleString("pt-BR")} ${views === 1 ? "visualização" : "visualizações"}`,
            avaliacao: `⭐ ${avaliacao.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}`,
        };
        el.querySelectorAll<HTMLElement>("[data-numero]").forEach((etiqueta) => {
            const texto = textos[etiqueta.dataset.numero!]!;
            if (etiqueta.textContent && etiqueta.textContent !== texto) animar(etiqueta, "mudou");
            if (etiqueta.textContent !== texto) etiqueta.textContent = texto;
        });

        el.querySelectorAll<HTMLFormElement>(".visualizacao-linha").forEach((form, i) => {
            atualizarLinha(form, ASSINATURAS[i]!, contexto.nome);
        });
    },
};
