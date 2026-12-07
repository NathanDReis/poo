// Representação visual do Video (projeto das aulas 14 e 15): um player.
// A tela mostra o título e se o vídeo está tocando (a barra de progresso anda) ou
// pausado. Embaixo ficam as visualizações, as curtidas e a avaliação.
// Os botões são os métodos da interface AcoesVideo: `play()`, `pause()` e `like()`.
// Eles mandam o comando para o console do playground, como os botões do livro.
//
// Lê os getters `titulo`, `avaliacao`, `views`, `curtidas` e `reproduzindo` (ou
// `getTitulo`, `getAvaliacao`, `getViews`, `getCurtidas` e `getReproduzindo`).
// Se a classe ainda não tiver algum dos métodos, o botão dele não aparece.

import type { ContextoView, View } from "../playground.ts";
import { temMetodo } from "./pessoa.ts";

export interface VideoVisivel {
    titulo?: string;
    avaliacao?: number;
    views?: number;
    curtidas?: number;
    reproduzindo?: boolean;
    getTitulo?: string;
    getAvaliacao?: number;
    getViews?: number;
    getCurtidas?: number;
    getReproduzindo?: boolean;
}

const ACOES = [
    { chamada: "play()", rotulo: "▶ Play" },
    { chamada: "pause()", rotulo: "⏸ Pause" },
    { chamada: "like()", rotulo: "👍 Like" },
];

const CORES = ["peach", "mint", "lavender", "sky"];

// Último contexto de cada vídeo, usado pelos botões.
const contextos = new WeakMap<HTMLElement, ContextoView>();

const numero = (valor: unknown): number => Number(valor) || 0;

// O mesmo título sempre ganha a mesma cor de tela (hash FNV-1a).
function corDe(titulo: string): string {
    let hash = 2166136261;
    for (const letra of titulo) {
        hash ^= letra.codePointAt(0)!;
        hash = Math.imul(hash, 16777619) >>> 0;
    }
    return CORES[hash % CORES.length]!;
}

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

// Atualiza um contador e faz ele pular quando o valor aumenta.
function contar(el: HTMLElement, chave: string, valor: number, texto: string): void {
    const alvo = el.querySelector<HTMLElement>(`[data-contador="${chave}"]`)!;
    const anterior = alvo.dataset.valor;
    if (anterior !== undefined && valor > Number(anterior)) animar(alvo, "mudou");
    alvo.dataset.valor = String(valor);
    if (alvo.textContent !== texto) alvo.textContent = texto;
}

const plural = (n: number, um: string, varios: string): string => `${n.toLocaleString("pt-BR")} ${n === 1 ? um : varios}`;

export const videoView: View<VideoVisivel> = {
    criar() {
        const el = document.createElement("article");
        el.className = "video";
        el.innerHTML = `
            <div class="video-tela" aria-hidden="true">
                <span class="video-icone"></span>
                <span class="video-tela-titulo"></span>
                <span class="video-barra"><span></span></span>
            </div>

            <div class="video-dados">
                <strong class="video-titulo"></strong>
                <span class="video-status"></span>
            </div>

            <div class="video-numeros">
                <span data-contador="views"></span>
                <span data-contador="curtidas"></span>
                <span data-contador="avaliacao"></span>
            </div>

            <div class="video-acoes">
                ${ACOES.map(({ chamada, rotulo }) => `<button type="button" data-chamada="${chamada}">${rotulo}</button>`).join("")}
            </div>
        `;

        el.querySelector(".video-acoes")!.addEventListener("click", (evento) => {
            const botao = (evento.target as HTMLElement).closest<HTMLButtonElement>("button[data-chamada]");
            const contexto = contextos.get(el);
            if (!botao || !contexto?.nome) return;
            contexto.executar(`${contexto.nome}.${botao.dataset.chamada}`);
        });

        return el;
    },

    atualizar(el, video, contexto) {
        contextos.set(el, contexto);

        const titulo = String(video.titulo ?? video.getTitulo ?? "?");
        const views = numero(video.views ?? video.getViews);
        const curtidas = numero(video.curtidas ?? video.getCurtidas);
        const avaliacao = numero(video.avaliacao ?? video.getAvaliacao);
        const reproduzindo = Boolean(video.reproduzindo ?? video.getReproduzindo);

        el.dataset.cor = corDe(titulo);
        el.classList.toggle("reproduzindo", reproduzindo);

        trocarTexto(el, ".video-icone", reproduzindo ? "⏸" : "▶");
        trocarTexto(el, ".video-tela-titulo", titulo);
        trocarTexto(el, ".video-titulo", titulo);
        trocarTexto(el, ".video-status", reproduzindo ? "Reproduzindo" : "Pausado");

        contar(el, "views", views, `👁 ${plural(views, "visualização", "visualizações")}`);
        contar(el, "curtidas", curtidas, `👍 ${plural(curtidas, "curtida", "curtidas")}`);
        contar(el, "avaliacao", avaliacao, `⭐ ${avaliacao.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}`);

        // Play só faz sentido pausado, e Pause só tocando. Sem variável, nada pode ser chamado.
        el.querySelectorAll<HTMLButtonElement>(".video-acoes button").forEach((botao) => {
            const chamada = botao.dataset.chamada!;
            botao.hidden = !temMetodo(video, chamada);
            botao.disabled =
                !contexto.nome ||
                (chamada === "play()" && reproduzindo) ||
                (chamada === "pause()" && !reproduzindo);
        });
    },
};
