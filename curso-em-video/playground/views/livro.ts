// Representação visual do Livro da aula 09.
// Mostra a capa (fechado) ou as páginas abertas, o título, o autor, o leitor e
// uma barra com o progresso da leitura (página atual / total de páginas).
// Os botões mandam o comando para o console do playground, para o aluno ver qual
// método da interface Publicacao foi chamado (ex.: `livros[0].abrir()`).
// Lê os getters `getTitulo`, `getAutor`, `getTotalPaginas`, `getPaginaAtual`,
// `getAberto` e `getLeitor`.

import type { ContextoView, View } from "../playground.ts";
import { nomeDe, type PessoaVisivel } from "./pessoa.ts";

interface LivroVisivel {
    getTitulo?: string;
    getAutor?: string;
    getTotalPaginas?: number;
    getPaginaAtual?: number;
    getAberto?: boolean;
    getLeitor?: PessoaVisivel;
}

const ACOES = [
    { metodo: "abrir", rotulo: "Abrir" },
    { metodo: "fechar", rotulo: "Fechar" },
    { metodo: "voltarPagina", rotulo: "← Voltar" },
    { metodo: "avancarPagina", rotulo: "Avançar →" },
    { metodo: "folhear", rotulo: "Folhear" },
];

const CORES = ["peach", "mint", "lavender", "sky"];

// Último contexto de cada livro, usado pelos botões.
const contextos = new WeakMap<HTMLElement, ContextoView>();

const numero = (valor: unknown): number => Number(valor) || 0;

// O mesmo título sempre ganha a mesma cor de capa (hash FNV-1a).
function corDe(titulo: string): string {
    let hash = 2166136261;
    for (const letra of titulo) {
        hash ^= letra.codePointAt(0)!;
        hash = Math.imul(hash, 16777619) >>> 0;
    }
    return CORES[hash % CORES.length];
}

function trocarTexto(el: HTMLElement, seletor: string, texto: string): void {
    const alvo = el.querySelector(seletor)!;
    if (alvo.textContent !== texto) alvo.textContent = texto;
}

export const livroView: View<LivroVisivel> = {
    criar() {
        const el = document.createElement("article");
        el.className = "livro";
        el.innerHTML = `
            <div class="livro-objeto" aria-hidden="true">
                <div class="livro-capa">
                    <span class="livro-capa-titulo"></span>
                    <span class="livro-capa-autor"></span>
                </div>
                <div class="livro-paginas">
                    <span class="livro-pagina esquerda"></span>
                    <span class="livro-pagina direita"></span>
                </div>
            </div>

            <span class="livro-status"></span>

            <div class="livro-dados">
                <strong class="livro-titulo"></strong>
                <span class="livro-autor"></span>
                <span class="livro-leitor"></span>
            </div>

            <div class="livro-progresso" role="img"><span></span></div>
            <span class="livro-pagina-atual"></span>

            <div class="livro-acoes">
                ${ACOES.map(({ metodo, rotulo }) => `<button type="button" data-metodo="${metodo}">${rotulo}</button>`).join("")}
            </div>
        `;

        el.querySelector(".livro-acoes")!.addEventListener("click", (evento) => {
            const botao = (evento.target as HTMLElement).closest<HTMLButtonElement>("button[data-metodo]");
            const contexto = contextos.get(el);
            if (!botao || !contexto?.nome) return;
            contexto.executar(`${contexto.nome}.${botao.dataset.metodo}()`);
        });

        return el;
    },

    atualizar(el, livro, contexto) {
        contextos.set(el, contexto);

        const titulo = String(livro.getTitulo ?? "?");
        const autor = String(livro.getAutor ?? "?");
        const total = numero(livro.getTotalPaginas);
        const atual = numero(livro.getPaginaAtual);
        const aberto = Boolean(livro.getAberto);
        const leitor = livro.getLeitor;

        el.dataset.cor = corDe(titulo);
        el.classList.toggle("aberto", aberto);

        trocarTexto(el, ".livro-capa-titulo", titulo);
        trocarTexto(el, ".livro-capa-autor", autor);
        trocarTexto(el, ".livro-pagina.esquerda", aberto && atual > 0 ? String(atual) : "");
        trocarTexto(el, ".livro-pagina.direita", aberto && atual < total ? String(atual + 1) : "");

        trocarTexto(el, ".livro-status", aberto ? "📖 Aberto" : "📕 Fechado");
        trocarTexto(el, ".livro-titulo", titulo);
        trocarTexto(el, ".livro-autor", `de ${autor}`);
        trocarTexto(el, ".livro-leitor", leitor ? `Leitor: ${nomeDe(leitor)}` : "Sem leitor");

        const fracao = total ? Math.min(1, atual / total) : 0;
        el.querySelector<HTMLElement>(".livro-progresso span")!.style.width = `${fracao * 100}%`;
        el.querySelector(".livro-progresso")!.setAttribute("aria-label", `Página ${atual} de ${total}`);
        trocarTexto(el, ".livro-pagina-atual", `Página ${atual} de ${total} · ${Math.round(fracao * 100)}%`);

        // Anima a página virando quando a página atual muda.
        const anterior = el.dataset.pagina;
        if (anterior !== undefined && Number(anterior) !== atual) {
            const classe = atual > Number(anterior) ? "virando-frente" : "virando-tras";
            el.classList.remove("virando-frente", "virando-tras");
            void el.offsetWidth;
            el.classList.add(classe);
        }
        el.dataset.pagina = String(atual);

        // Sem variável apontando para o livro, não há como chamar os métodos pelo console.
        el.querySelectorAll<HTMLButtonElement>(".livro-acoes button").forEach((botao) => {
            botao.disabled = !contexto.nome;
        });
    },
};
