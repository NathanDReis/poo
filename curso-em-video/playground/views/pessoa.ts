// Representação visual da Pessoa (aulas 09 e 10): um crachá.
// Mostra um avatar de acordo com o sexo, o nome e a idade.
// O botão "Aniversário" manda `<nome>.fazerAniversario()` para o console do
// playground, para o aluno ver qual método foi chamado.
// Lê os getters `getNome`, `getIdade` e `getSexo`, se existirem. Sem eles, lê os
// atributos `nome`, `idade` e `sexo`: são `private` ou `protected` no TypeScript, mas
// em JavaScript viram propriedades comuns, então a view consegue ler.
//
// `criarPessoaView` monta o crachá e aceita uma extensão. As views de Aluno, Professor e
// Funcionario usam isso como a herança das classes: recebem tudo o que o crachá da
// Pessoa já tem e só acrescentam o que é delas (detalhes, situação e botões).

import type { ContextoView, View } from "../playground.ts";

export interface PessoaVisivel {
    getNome?: string;
    getIdade?: number;
    getSexo?: string;
    nome?: string;
    idade?: number;
    sexo?: string;
}

// Botão que chama um método do objeto pelo console do playground.
export interface AcaoPessoa<T> {
    rotulo: string;
    // Chamada sem o nome da variável, ex.: "cancelarMatricula()".
    chamada: string;
    desabilitada?(objeto: T): boolean;
}

export interface ExtensaoPessoa<T> {
    // Modificador de cor do crachá (mint, sky, peach). Sem ele, fica lavanda.
    cor?: string;
    // Avatar por sexo ("F" e "M").
    avatares?: Record<string, string>;
    // Linhas extras, mostradas como etiquetas. A etiqueta pisca quando o texto muda.
    detalhes?(objeto: T): string[];
    // Situação atual (ex.: matriculado). `ativo: false` deixa o crachá apagado.
    situacao?(objeto: T): { texto: string; ativo: boolean };
    acoes?: AcaoPessoa<T>[];
}

const AVATARES: Record<string, string> = { F: "👩", M: "👨" };

export const nomeDe = (pessoa: PessoaVisivel | undefined): string => String(pessoa?.getNome ?? pessoa?.nome ?? "?");

// Confere se o objeto tem o método de uma chamada como "fazerAniversario()".
// Comandos que não chamam método, como "login = true", sempre valem.
export function temMetodo(objeto: object, chamada: string): boolean {
    const parentese = chamada.indexOf("(");
    if (parentese < 0) return true;
    const metodo = chamada.slice(0, parentese);
    return typeof (objeto as Record<string, unknown>)[metodo] === "function";
}

function trocarTexto(el: Element, seletor: string, texto: string): void {
    const alvo = el.querySelector(seletor)!;
    if (alvo.textContent !== texto) alvo.textContent = texto;
}

// Reinicia uma animação de CSS trocando a classe.
function animar(el: HTMLElement, classe: string): void {
    el.classList.remove(classe);
    void el.offsetWidth;
    el.classList.add(classe);
}

export function criarPessoaView<T extends PessoaVisivel>(extensao: ExtensaoPessoa<T> = {}): View<T> {
    const avatares = extensao.avatares ?? AVATARES;
    const acoes: AcaoPessoa<T>[] = [{ rotulo: "Aniversário", chamada: "fazerAniversario()" }, ...(extensao.acoes ?? [])];

    // Último contexto de cada crachá, usado pelos botões.
    const contextos = new WeakMap<HTMLElement, ContextoView>();

    return {
        criar() {
            const el = document.createElement("article");
            el.className = "pessoa";
            if (extensao.cor) el.dataset.cor = extensao.cor;
            el.innerHTML = `
                <span class="pessoa-avatar" aria-hidden="true"></span>
                <span class="pessoa-identidade">
                    <strong class="pessoa-nome"></strong>
                    <span class="pessoa-info"></span>
                </span>
                <span class="pessoa-bolo" aria-hidden="true">🎂</span>
                <span class="pessoa-situacao" hidden></span>
                <span class="pessoa-detalhes"></span>
                <span class="pessoa-acoes"></span>
            `;

            const botoes = el.querySelector(".pessoa-acoes")!;
            for (const acao of acoes) {
                const botao = document.createElement("button");
                botao.type = "button";
                botao.textContent = acao.rotulo;
                botao.addEventListener("click", () => {
                    const contexto = contextos.get(el);
                    if (contexto?.nome) contexto.executar(`${contexto.nome}.${acao.chamada}`);
                });
                botoes.append(botao);
            }

            return el;
        },

        atualizar(el, pessoa, contexto) {
            contextos.set(el, contexto);

            const idade = Number(pessoa.getIdade ?? pessoa.idade) || 0;
            const sexo = String(pessoa.getSexo ?? pessoa.sexo ?? "").toUpperCase();

            trocarTexto(el, ".pessoa-avatar", avatares[sexo] ?? "🧑");
            trocarTexto(el, ".pessoa-nome", nomeDe(pessoa));
            trocarTexto(el, ".pessoa-info", `${idade} ${idade === 1 ? "ano" : "anos"} · ${sexo === "F" ? "Feminino" : sexo === "M" ? "Masculino" : "?"}`);

            // Comemora quando a idade aumenta.
            const anterior = Number(el.dataset.idade);
            if (el.dataset.idade !== undefined && idade > anterior) animar(el, "comemorando");
            el.dataset.idade = String(idade);

            // Situação (só nas subclasses que definem uma).
            const situacao = extensao.situacao?.(pessoa);
            const selo = el.querySelector<HTMLElement>(".pessoa-situacao")!;
            selo.hidden = !situacao;
            if (situacao) {
                if (selo.textContent !== situacao.texto) selo.textContent = situacao.texto;
                el.classList.toggle("inativa", !situacao.ativo);
            }

            // Detalhes: uma etiqueta por linha. Quando o texto muda, a etiqueta pisca.
            const detalhes = extensao.detalhes?.(pessoa) ?? [];
            const caixa = el.querySelector<HTMLElement>(".pessoa-detalhes")!;
            caixa.hidden = detalhes.length === 0;
            detalhes.forEach((texto, i) => {
                let etiqueta = caixa.children[i] as HTMLElement | undefined;
                if (!etiqueta) {
                    etiqueta = document.createElement("span");
                    caixa.append(etiqueta);
                } else if (etiqueta.textContent !== texto) {
                    animar(etiqueta, "mudou");
                }
                if (etiqueta.textContent !== texto) etiqueta.textContent = texto;
            });

            // Sem variável apontando para o objeto, não há como chamar o método pelo console.
            // Botão de um método que a classe não tem fica escondido.
            el.querySelectorAll<HTMLButtonElement>(".pessoa-acoes button").forEach((botao, i) => {
                botao.hidden = !temMetodo(pessoa, acoes[i].chamada);
                botao.disabled = !contexto.nome || Boolean(acoes[i].desabilitada?.(pessoa));
            });
        },
    };
}

export const pessoaView = criarPessoaView();
