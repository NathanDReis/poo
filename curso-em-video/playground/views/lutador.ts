// Representação visual do Lutador da aula 07: uma carta do Ultra Emoji Combat.
// Mostra o emoji e a bandeira do lutador, a categoria, o peso em uma régua com as
// faixas de categoria e o cartel (vitórias, derrotas e empates) em uma barra.
// Os botões mandam o comando para o console do playground, para o aluno ver qual
// método da interface foi chamado (ex.: `lutadores[0].ganharLuta()`).
// Lê os getters `getNome`, `getNacionalidade`, `getIdade`, `getAltura`, `getPeso`,
// `getCategoria`, `getVitorias`, `getDerrotas` e `getEmpates`.

import type { ContextoView, View } from "../playground.ts";

interface LutadorVisivel {
    getNome?: string;
    getNacionalidade?: string;
    getIdade?: number;
    getAltura?: number;
    getPeso?: number;
    getCategoria?: string;
    getVitorias?: number;
    getDerrotas?: number;
    getEmpates?: number;
}

// Faixas de peso da aula: abaixo de 52,2 kg ou acima de 120,2 kg o lutador é inválido.
const FAIXAS = [
    { nome: "Leve", ate: 70.3 },
    { nome: "Médio", ate: 83.9 },
    { nome: "Pesado", ate: 120.2 },
];
const PESO_MINIMO = 52.2;
const PESO_MAXIMO = FAIXAS[FAIXAS.length - 1].ate;

const EMOJIS = ["😎", "🤖", "👻", "🐲", "👽", "🤠", "🦊", "🐯", "🦁", "🐸", "🦈", "🥷"];

export const BANDEIRAS: Record<string, string> = {
    "alemanha": "🇩🇪",
    "argentina": "🇦🇷",
    "austrália": "🇦🇺",
    "brasil": "🇧🇷",
    "canadá": "🇨🇦",
    "china": "🇨🇳",
    "espanha": "🇪🇸",
    "eua": "🇺🇸",
    "frança": "🇫🇷",
    "itália": "🇮🇹",
    "japão": "🇯🇵",
    "méxico": "🇲🇽",
    "portugal": "🇵🇹",
    "reino unido": "🇬🇧",
    "rússia": "🇷🇺",
};

const ACOES = [
    { metodo: "ganharLuta", rotulo: "+ Vitória" },
    { metodo: "perderLuta", rotulo: "+ Derrota" },
    { metodo: "empatarLuta", rotulo: "+ Empate" },
    { metodo: "apresentar", rotulo: "Apresentar" },
];

// Último contexto de cada carta, usado pelos botões.
const contextos = new WeakMap<HTMLElement, ContextoView>();

const numero = (valor: unknown): number => Number(valor) || 0;

// Emojis escolhidos para alguns lutadores. Os demais são sorteados pelo nome.
const EMOJIS_FIXOS: Record<string, string> = {
    "Pretty Boy": "😎",
    "UFOCobol": "🛸",
};

// O mesmo nome sempre ganha o mesmo emoji (hash FNV-1a do nome).
export function emojiDe(nome: string): string {
    if (EMOJIS_FIXOS[nome]) return EMOJIS_FIXOS[nome];

    let hash = 2166136261;
    for (const letra of nome) {
        hash ^= letra.codePointAt(0)!;
        hash = Math.imul(hash, 16777619) >>> 0;
    }
    return EMOJIS[hash % EMOJIS.length];
}

// "Médio" vira "medio", para usar como valor de atributo no CSS.
export function chave(texto: string): string {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function trocarTexto(el: HTMLElement, seletor: string, texto: string): void {
    const alvo = el.querySelector(seletor)!;
    if (alvo.textContent !== texto) alvo.textContent = texto;
}

// Reinicia uma animação de CSS, mesmo que a classe já esteja aplicada.
function animar(el: HTMLElement, classe: string): void {
    el.classList.remove("venceu", "perdeu", "empatou");
    void el.offsetWidth;
    el.classList.add(classe);
}

export const lutadorView: View<LutadorVisivel> = {
    criar() {
        const el = document.createElement("article");
        el.className = "lutador";
        el.innerHTML = `
            <header class="lutador-topo">
                <span class="lutador-avatar" aria-hidden="true"></span>
                <span class="lutador-identidade">
                    <strong class="lutador-nome"></strong>
                    <span class="lutador-info"></span>
                </span>
                <span class="lutador-bandeira"></span>
            </header>

            <span class="lutador-categoria"></span>

            <div class="lutador-regua" role="img">
                <div class="lutador-faixas">
                    ${FAIXAS.map(({ nome }) => `<span data-faixa="${chave(nome)}">${nome}</span>`).join("")}
                </div>
                <span class="lutador-marcador"></span>
            </div>
            <span class="lutador-peso"></span>

            <div class="lutador-cartel" role="img">
                <span class="v"></span><span class="d"></span><span class="e"></span>
            </div>
            <dl class="lutador-numeros">
                <div><dt>V</dt><dd data-num="v"></dd></div>
                <div><dt>D</dt><dd data-num="d"></dd></div>
                <div><dt>E</dt><dd data-num="e"></dd></div>
                <div><dt>Aprov.</dt><dd data-num="aprov"></dd></div>
            </dl>

            <div class="lutador-acoes">
                ${ACOES.map(({ metodo, rotulo }) => `<button type="button" data-metodo="${metodo}">${rotulo}</button>`).join("")}
            </div>

            <div class="lutador-modal" role="dialog" aria-modal="true" aria-label="Apresentação" hidden>
                <button type="button" class="lutador-fechar" aria-label="Fechar">×</button>
                <div class="lutador-fala"></div>
            </div>
        `;

        const modal = el.querySelector<HTMLElement>(".lutador-modal")!;
        const fala = el.querySelector<HTMLElement>(".lutador-fala")!;
        const fechar = el.querySelector<HTMLButtonElement>(".lutador-fechar")!;
        let botaoAnterior: HTMLButtonElement | null = null;

        // Mostra as linhas que o apresentar() imprimiu. Linhas só de "-" viram um divisor.
        function abrirModal(linhas: string[], origem: HTMLButtonElement): void {
            fala.replaceChildren(
                ...linhas.map((linha, i) => {
                    if (/^-+$/.test(linha.trim())) return document.createElement("hr");
                    const p = document.createElement("p");
                    p.textContent = linha;
                    if (i === 0) p.className = "lutador-chamada";
                    return p;
                }),
            );
            botaoAnterior = origem;
            modal.hidden = false;
            el.classList.add("apresentando");
            fechar.focus();
        }

        function fecharModal(): void {
            if (modal.hidden) return;
            modal.hidden = true;
            el.classList.remove("apresentando");
            botaoAnterior?.focus();
        }

        fechar.addEventListener("click", fecharModal);
        modal.addEventListener("click", (evento) => {
            if (evento.target === modal) fecharModal();
        });
        modal.addEventListener("keydown", (evento) => {
            if (evento.key === "Escape") fecharModal();
        });

        // Faixas da régua proporcionais ao tamanho de cada categoria.
        let inicio = PESO_MINIMO;
        el.querySelector<HTMLElement>(".lutador-faixas")!.style.gridTemplateColumns = FAIXAS.map(({ ate }) => {
            const largura = ate - inicio;
            inicio = ate;
            return `${largura}fr`;
        }).join(" ");

        el.querySelector(".lutador-acoes")!.addEventListener("click", (evento) => {
            const botao = (evento.target as HTMLElement).closest<HTMLButtonElement>("button[data-metodo]");
            const contexto = contextos.get(el);
            if (!botao || !contexto?.nome) return;
            const comando = `${contexto.nome}.${botao.dataset.metodo}()`;

            if (botao.dataset.metodo !== "apresentar") {
                contexto.executar(comando);
                return;
            }

            // Guarda o que o método imprimir, sem deixar de mandar para o console.
            const linhas: string[] = [];
            const logOriginal = console.log;
            console.log = (...args: unknown[]) => {
                linhas.push(args.map(String).join(" "));
                logOriginal(...args);
            };
            try {
                contexto.executar(comando);
            } finally {
                console.log = logOriginal;
            }
            if (linhas.length) abrirModal(linhas, botao);
        });

        return el;
    },

    atualizar(el, lutador, contexto) {
        contextos.set(el, contexto);

        const nome = String(lutador.getNome ?? "?");
        const pais = String(lutador.getNacionalidade ?? "");
        const peso = numero(lutador.getPeso);
        const altura = numero(lutador.getAltura);
        const categoria = String(lutador.getCategoria ?? "Inválido");
        const v = numero(lutador.getVitorias);
        const d = numero(lutador.getDerrotas);
        const e = numero(lutador.getEmpates);
        const total = v + d + e;
        const aprov = total ? Math.round((v / total) * 100) : 0;

        // Cabeçalho
        trocarTexto(el, ".lutador-avatar", emojiDe(nome));
        trocarTexto(el, ".lutador-nome", nome);
        trocarTexto(
            el,
            ".lutador-info",
            `${numero(lutador.getIdade)} anos · ${altura.toLocaleString("pt-BR", { minimumFractionDigits: 2 })} m`,
        );
        trocarTexto(el, ".lutador-bandeira", BANDEIRAS[pais.toLowerCase()] ?? pais);
        el.querySelector(".lutador-bandeira")!.setAttribute("title", pais);

        // Categoria e régua de peso
        trocarTexto(el, ".lutador-categoria", categoria);
        el.dataset.categoria = chave(categoria);
        el.querySelectorAll<HTMLElement>("[data-faixa]").forEach((faixa) => {
            faixa.classList.toggle("atual", faixa.dataset.faixa === el.dataset.categoria);
        });

        const posicao = Math.min(1, Math.max(0, (peso - PESO_MINIMO) / (PESO_MAXIMO - PESO_MINIMO)));
        el.querySelector<HTMLElement>(".lutador-marcador")!.style.left = `${posicao * 100}%`;
        trocarTexto(el, ".lutador-peso", `${peso.toLocaleString("pt-BR")} kg`);
        el.querySelector(".lutador-regua")!.setAttribute("aria-label", `${peso} kg, categoria ${categoria}`);

        // Cartel
        const fracao = (n: number) => `${total ? (n / total) * 100 : 0}%`;
        el.querySelector<HTMLElement>(".lutador-cartel .v")!.style.width = fracao(v);
        el.querySelector<HTMLElement>(".lutador-cartel .d")!.style.width = fracao(d);
        el.querySelector<HTMLElement>(".lutador-cartel .e")!.style.width = fracao(e);
        el.querySelector(".lutador-cartel")!.setAttribute(
            "aria-label",
            `${v} vitórias, ${d} derrotas e ${e} empates`,
        );
        trocarTexto(el, '[data-num="v"]', String(v));
        trocarTexto(el, '[data-num="d"]', String(d));
        trocarTexto(el, '[data-num="e"]', String(e));
        trocarTexto(el, '[data-num="aprov"]', `${aprov}%`);

        // Anima a carta quando o cartel muda.
        const anterior = el.dataset.cartel?.split(",").map(Number);
        if (anterior) {
            if (v > anterior[0]) animar(el, "venceu");
            else if (d > anterior[1]) animar(el, "perdeu");
            else if (e > anterior[2]) animar(el, "empatou");
        }
        el.dataset.cartel = `${v},${d},${e}`;

        // Sem variável apontando para o lutador, não há como chamar os métodos pelo console.
        el.querySelectorAll<HTMLButtonElement>(".lutador-acoes button").forEach((botao) => {
            botao.disabled = !contexto.nome;
        });
    },
};
