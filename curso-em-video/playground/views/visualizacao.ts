// Representação visual da Visualizacao (projeto da aula 15): um ingresso que liga um
// Gafanhoto (espectador) a um Video (filme). Mostra quem assistiu, o que assistiu e os
// números atuais do vídeo. É agregação: o gafanhoto e o vídeo existem fora da
// visualização, então as fichas deles no palco também mudam quando ela age sobre eles.
//
// Lê `espectador` e `filme` (ou `getEspectador` e `getFilme`). Do espectador, usa o nome.
// Do filme, o título, as visualizações e a avaliação.
//
// Os botões de avaliar são configuráveis, porque cada sobrecarga de `avaliar()` pode ter
// uma assinatura diferente. `criarVisualizacaoView` recebe as chamadas que a classe
// aceita. Botão de um método que a classe ainda não tem fica escondido.

import type { ContextoView, View } from "../playground.ts";
import { nomeDe, temMetodo, type PessoaVisivel } from "./pessoa.ts";
import type { VideoVisivel } from "./video.ts";

export interface VisualizacaoVisivel {
    espectador?: PessoaVisivel;
    filme?: VideoVisivel;
    getEspectador?: PessoaVisivel;
    getFilme?: VideoVisivel;
}

export interface AcaoVisualizacao {
    rotulo: string;
    // Chamada sem o nome da variável, ex.: "avaliar(8)".
    chamada: string;
}

const AVATARES: Record<string, string> = { F: "👩", M: "👨" };

const numero = (valor: unknown): number => Number(valor) || 0;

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

export function criarVisualizacaoView(acoes: AcaoVisualizacao[] = [{ rotulo: "Avaliar", chamada: "avaliar()" }]): View<VisualizacaoVisivel> {
    // Último contexto de cada ingresso, usado pelos botões.
    const contextos = new WeakMap<HTMLElement, ContextoView>();

    return {
        criar() {
            const el = document.createElement("article");
            el.className = "visualizacao";
            el.innerHTML = `
                <div class="visualizacao-par">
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
                <div class="visualizacao-acoes">
                    ${acoes.map((acao, i) => `<button type="button" data-acao="${i}">${acao.rotulo}</button>`).join("")}
                </div>
            `;

            el.querySelector(".visualizacao-acoes")!.addEventListener("click", (evento) => {
                const botao = (evento.target as HTMLElement).closest<HTMLButtonElement>("button[data-acao]");
                const contexto = contextos.get(el);
                if (!botao || !contexto?.nome) return;
                contexto.executar(`${contexto.nome}.${acoes[Number(botao.dataset.acao)]!.chamada}`);
            });

            return el;
        },

        atualizar(el, visualizacao, contexto) {
            contextos.set(el, contexto);

            const espectador = visualizacao.espectador ?? visualizacao.getEspectador;
            const filme = visualizacao.filme ?? visualizacao.getFilme;
            const sexo = String(espectador?.getSexo ?? espectador?.sexo ?? "").toUpperCase();
            const titulo = String(filme?.titulo ?? filme?.getTitulo ?? "?");
            const views = numero(filme?.views ?? filme?.getViews);
            const avaliacao = numero(filme?.avaliacao ?? filme?.getAvaliacao);

            trocarTexto(el, ".visualizacao-avatar", AVATARES[sexo] ?? "🧑");
            trocarTexto(el, ".visualizacao-espectador", espectador ? nomeDe(espectador) : "Sem espectador");
            trocarTexto(el, ".visualizacao-filme", `assistiu a "${titulo}"`);

            const textos: Record<string, string> = {
                views: `👁 ${views.toLocaleString("pt-BR")} ${views === 1 ? "visualização" : "visualizações"}`,
                avaliacao: `⭐ ${avaliacao.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}`,
            };
            el.querySelectorAll<HTMLElement>("[data-numero]").forEach((etiqueta) => {
                const texto = textos[etiqueta.dataset.numero!]!;
                if (etiqueta.textContent && etiqueta.textContent !== texto) animar(etiqueta, "mudou");
                if (etiqueta.textContent !== texto) etiqueta.textContent = texto;
            });

            // Sem variável apontando para a visualização, não há como chamar os métodos.
            el.querySelectorAll<HTMLButtonElement>(".visualizacao-acoes button").forEach((botao) => {
                const acao = acoes[Number(botao.dataset.acao)]!;
                botao.hidden = !temMetodo(visualizacao, acao.chamada);
                botao.disabled = !contexto.nome;
            });
        },
    };
}

export const visualizacaoView = criarVisualizacaoView();
