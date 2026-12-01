// Representação visual da Luta da aula 08: um cartaz do Ultra Emoji Combat.
// Mostra o desafiado e o desafiante frente a frente, a categoria, o cartel de
// cada um e se a luta está aprovada. O botão "Lutar!" manda `<nome>.lutar()`
// para o console do playground e mostra o que o método imprimiu.
// Quando o cartel de um dos lutadores muda, o cartaz destaca o vencedor.
// Lê os getters `getDesafiado` e `getDesafiante` e os atributos `aprovada` e
// `rounds`. Eles são `private` no TypeScript, mas em JavaScript viram propriedades
// comuns, então a view consegue ler (o mesmo vale para a view padrão).

import type { ContextoView, View } from "../playground.ts";
import { BANDEIRAS, chave, emojiDe } from "./lutador.ts";

interface LutadorVisivel {
    getNome?: string;
    getNacionalidade?: string;
    getCategoria?: string;
    getVitorias?: number;
    getDerrotas?: number;
    getEmpates?: number;
}

interface LutaVisivel {
    getDesafiado?: LutadorVisivel;
    getDesafiante?: LutadorVisivel;
    aprovada?: boolean;
    rounds?: number;
}

type Lado = "desafiado" | "desafiante";

// Último contexto de cada cartaz, usado pelo botão.
const contextos = new WeakMap<HTMLElement, ContextoView>();

const numero = (valor: unknown): number => Number(valor) || 0;

function trocarTexto(el: HTMLElement, seletor: string, texto: string): void {
    const alvo = el.querySelector(seletor)!;
    if (alvo.textContent !== texto) alvo.textContent = texto;
}

function canto(lado: Lado, rotulo: string): string {
    return `
        <div class="luta-canto" data-lado="${lado}">
            <span class="luta-rotulo">${rotulo}</span>
            <span class="luta-avatar" aria-hidden="true"></span>
            <strong class="luta-nome"></strong>
            <span class="luta-pais"></span>
            <span class="luta-cartel"></span>
            <span class="luta-selo">Venceu!</span>
        </div>
    `;
}

function preencherCanto(el: HTMLElement, lado: Lado, lutador: LutadorVisivel | undefined): void {
    const canto = el.querySelector<HTMLElement>(`[data-lado="${lado}"]`)!;
    canto.classList.toggle("vazio", !lutador);

    if (!lutador) {
        trocarTexto(canto, ".luta-avatar", "?");
        trocarTexto(canto, ".luta-nome", "A definir");
        trocarTexto(canto, ".luta-pais", "");
        trocarTexto(canto, ".luta-cartel", "");
        return;
    }

    const nome = String(lutador.getNome ?? "?");
    const pais = String(lutador.getNacionalidade ?? "");
    const v = numero(lutador.getVitorias);
    const d = numero(lutador.getDerrotas);
    const e = numero(lutador.getEmpates);

    trocarTexto(canto, ".luta-avatar", emojiDe(nome));
    trocarTexto(canto, ".luta-nome", nome);
    trocarTexto(canto, ".luta-pais", `${BANDEIRAS[pais.toLowerCase()] ?? ""} ${pais}`.trim());
    trocarTexto(canto, ".luta-cartel", `${v}V · ${d}D · ${e}E`);
}

// Cartel dos dois lutadores, para descobrir quem ganhou depois do lutar().
function cartel(lutador: LutadorVisivel | undefined): number[] {
    return [numero(lutador?.getVitorias), numero(lutador?.getDerrotas), numero(lutador?.getEmpates)];
}

function destacarResultado(el: HTMLElement, luta: LutaVisivel): void {
    const atual = `${cartel(luta.getDesafiado).join(",")}|${cartel(luta.getDesafiante).join(",")}`;
    const par = `${luta.getDesafiado?.getNome}|${luta.getDesafiante?.getNome}`;
    const anterior = el.dataset.cartel;
    const parAnterior = el.dataset.par;
    el.dataset.cartel = atual;
    el.dataset.par = par;

    // Lutadores novos: apaga o resultado da luta anterior.
    if (parAnterior !== par) {
        delete el.dataset.resultado;
        el.classList.remove("resultado");
    }

    // Só compara quando os lutadores são os mesmos de antes.
    if (!anterior || parAnterior !== par || anterior === atual) return;

    const [antesDesafiado] = anterior.split("|").map((c) => c.split(",").map(Number));
    const [vD, , eD] = cartel(luta.getDesafiado);

    let resultado: string;
    if (vD > antesDesafiado[0]) resultado = "desafiado";
    else if (eD > antesDesafiado[2]) resultado = "empate";
    else resultado = "desafiante";

    el.dataset.resultado = resultado;
    el.classList.remove("resultado");
    void el.offsetWidth;
    el.classList.add("resultado");
}

export const lutaView: View<LutaVisivel> = {
    criar() {
        const el = document.createElement("article");
        el.className = "luta";
        el.innerHTML = `
            <header class="luta-topo">
                <span class="luta-evento">Ultra Emoji Combat</span>
                <span class="luta-status"></span>
            </header>

            <span class="luta-categoria"></span>

            <div class="luta-ringue">
                ${canto("desafiado", "Desafiado")}
                <span class="luta-vs" aria-hidden="true">VS</span>
                ${canto("desafiante", "Desafiante")}
            </div>

            <p class="luta-empate">Empate!</p>

            <footer class="luta-rodape">
                <span class="luta-rounds"></span>
                <button type="button" class="luta-lutar">Lutar!</button>
            </footer>

            <div class="luta-modal" role="dialog" aria-modal="true" aria-label="Narração da luta" hidden>
                <button type="button" class="luta-fechar" aria-label="Fechar">×</button>
                <div class="luta-narracao"></div>
            </div>
        `;

        const modal = el.querySelector<HTMLElement>(".luta-modal")!;
        const narracao = el.querySelector<HTMLElement>(".luta-narracao")!;
        const fechar = el.querySelector<HTMLButtonElement>(".luta-fechar")!;
        const lutar = el.querySelector<HTMLButtonElement>(".luta-lutar")!;

        // Mostra as linhas que o lutar() imprimiu. Linhas só de "-" viram um divisor.
        function abrirModal(linhas: string[]): void {
            narracao.replaceChildren(
                ...linhas.map((linha) => {
                    if (/^-+$/.test(linha.trim())) return document.createElement("hr");
                    const p = document.createElement("p");
                    p.textContent = linha;
                    if (linha.startsWith("Apresento")) p.className = "luta-chamada";
                    return p;
                }),
            );
            modal.hidden = false;
            fechar.focus();
        }

        function fecharModal(): void {
            if (modal.hidden) return;
            modal.hidden = true;
            lutar.focus();
        }

        fechar.addEventListener("click", fecharModal);
        modal.addEventListener("click", (evento) => {
            if (evento.target === modal) fecharModal();
        });
        modal.addEventListener("keydown", (evento) => {
            if (evento.key === "Escape") fecharModal();
        });

        lutar.addEventListener("click", () => {
            const contexto = contextos.get(el);
            if (!contexto?.nome) return;

            // Guarda o que o método imprimir, sem deixar de mandar para o console.
            const linhas: string[] = [];
            const logOriginal = console.log;
            console.log = (...args: unknown[]) => {
                linhas.push(args.map(String).join(" "));
                logOriginal(...args);
            };
            try {
                contexto.executar(`${contexto.nome}.lutar()`);
            } finally {
                console.log = logOriginal;
            }
            if (linhas.length) abrirModal(linhas);
        });

        return el;
    },

    atualizar(el, luta, contexto) {
        contextos.set(el, contexto);

        const aprovada = Boolean(luta.aprovada);
        const desafiado = luta.getDesafiado;
        const desafiante = luta.getDesafiante;
        const categoria = desafiado?.getCategoria ?? desafiante?.getCategoria;

        el.classList.toggle("aprovada", aprovada);
        trocarTexto(el, ".luta-status", aprovada ? "Aprovada" : "Não aprovada");

        trocarTexto(el, ".luta-categoria", categoria ? `Categoria ${categoria}` : "Use marcarLuta(desafiado, desafiante)");
        el.dataset.categoria = categoria ? chave(categoria) : "";
        el.classList.toggle("sem-lutadores", !categoria);

        preencherCanto(el, "desafiado", desafiado);
        preencherCanto(el, "desafiante", desafiante);

        const rounds = numero(luta.rounds);
        trocarTexto(el, ".luta-rounds", `${rounds} ${rounds === 1 ? "round" : "rounds"}`);

        destacarResultado(el, luta);

        // A luta só acontece se estiver aprovada e houver uma variável para chamar o método.
        const botao = el.querySelector<HTMLButtonElement>(".luta-lutar")!;
        botao.disabled = !aprovada || !contexto.nome;
        botao.title = !aprovada ? "Marque uma luta válida antes de lutar." : "";
    },
};
