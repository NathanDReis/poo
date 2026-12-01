// Playground interativo das aulas.
// Mostra o código da classe, um console parecido com o DevTools e um "palco"
// onde cada objeto criado ganha uma representação visual que reage às mudanças.
// Classes sem `view` usam a view padrão, que mostra um card com os dados do objeto.

import { padraoView } from "./views/padrao.ts";

// Representação visual de um objeto no palco.
export interface View<T = any> {
    criar(): HTMLElement;
    atualizar(el: HTMLElement, objeto: T, contexto: ContextoView): void;
}

// O que a view sabe além do objeto: o nome da variável que aponta para ele
// e uma forma de rodar comandos no console (ex.: botões que chamam métodos).
export interface ContextoView {
    nome: string | undefined;
    executar(codigo: string): void;
}

type Construtor = new (...args: any[]) => object;

export interface ClasseNoPalco {
    classe: Construtor;
    view?: View;
}

interface OpcoesPlayground {
    alvo: HTMLElement | null;
    classes: Array<ClasseNoPalco | Construtor>;
    // Arquivos .ts mostrados em "Código da classe", relativos à página da aula.
    fontes?: string[];
    exemplos?: string[];
}

interface Registro {
    classe: Construtor;
    view: View;
    instancias: object[];
}

interface Cartao {
    figura: HTMLElement;
    elemento: HTMLElement;
    nome: HTMLElement;
    orfaoDesde: number | null;
}

const globais = window as unknown as Record<string, unknown>;
const GLOBAIS_INICIAIS = new Set(Object.keys(window));

// Liga cada classe exposta no console (um Proxy) à classe original.
const CLASSES_ORIGINAIS = new WeakMap<Function, Function>();

const PALAVRAS = [
    "class", "extends", "implements", "interface", "abstract", "constructor", "super", "return",
    "if", "else", "for", "of", "in", "this", "new", "throw", "get", "set", "static", "readonly",
    "public", "private", "protected", "override", "export", "import", "from", "const", "let", "var",
    "function", "type", "void", "number", "string", "boolean", "any", "unknown", "never",
    "true", "false", "null", "undefined",
].join("|");

const TOKENS = new RegExp(
    String.raw`(\/\/.*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|` +
        "`(?:\\\\.|[^`\\\\])*`" +
        String.raw`)|\b(${PALAVRAS})\b|(\b\d+(?:\.\d+)?\b)|(#[A-Za-z_$][\w$]*)`,
    "g",
);

const CLASSES_TOKEN = ["pg-com", "pg-str", "pg-kw", "pg-num", "pg-priv"];

export function escapar(texto: unknown): string {
    return String(texto)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
}

function span(classe: string, texto: string): string {
    return `<span class="${classe}">${escapar(texto)}</span>`;
}

export function destacar(codigo: string): string {
    let html = "";
    let ultimo = 0;

    for (const m of codigo.matchAll(TOKENS)) {
        html += escapar(codigo.slice(ultimo, m.index));
        const grupo = m.slice(1).findIndex(Boolean);
        html += span(CLASSES_TOKEN[grupo], m[0]);
        ultimo = m.index + m[0].length;
    }

    return html + escapar(codigo.slice(ultimo));
}

// Lê atributos públicos e getters (inclusive os que expõem campos privados).
export function propriedades(obj: object): Array<[string, unknown]> {
    const alvo = obj as Record<string, unknown>;
    const props: Array<[string, unknown]> = Object.entries(obj);
    const vistos = new Set(props.map(([chave]) => chave));
    let proto = Object.getPrototypeOf(obj);

    while (proto && proto !== Object.prototype) {
        for (const [chave, desc] of Object.entries(Object.getOwnPropertyDescriptors(proto))) {
            if (!desc.get || vistos.has(chave)) continue;
            vistos.add(chave);
            try {
                props.push([chave, alvo[chave]]);
            } catch {
                // getter que lança erro é ignorado
            }
        }
        proto = Object.getPrototypeOf(proto);
    }

    return props;
}

export function formatar(valor: unknown, profundidade = 0): string {
    if (valor === undefined) return span("pg-muted", "undefined");
    if (valor === null) return span("pg-muted", "null");

    switch (typeof valor) {
        case "string":
            return span("pg-str", `'${valor}'`);
        case "number":
        case "bigint":
            return span("pg-num", String(valor));
        case "boolean":
            return span("pg-kw", String(valor));
        case "symbol":
            return span("pg-muted", valor.toString());
        case "function": {
            const funcao = CLASSES_ORIGINAIS.get(valor) ?? valor;
            const fonte = Function.prototype.toString.call(funcao);
            return fonte.startsWith("class")
                ? `${span("pg-kw", "class")} ${escapar(funcao.name)}`
                : `${span("pg-kw", "ƒ")} ${escapar(funcao.name || "anônima")}()`;
        }
    }

    if (valor instanceof Error) return escapar(`${valor.name}: ${valor.message}`);

    if (Array.isArray(valor)) {
        if (profundidade > 1) return `Array(${valor.length})`;
        return `[${valor.map((item) => formatar(item, profundidade + 1)).join(", ")}]`;
    }

    const objeto = valor as object;
    const nome = objeto.constructor?.name;
    const prefixo = nome && nome !== "Object" ? `${escapar(nome)} ` : "";

    if (profundidade > 1) return `${prefixo}{…}`;

    const corpo = propriedades(objeto)
        .map(([chave, v]) => `${span("pg-key", chave)}: ${formatar(v, profundidade + 1)}`)
        .join(", ");

    return `${prefixo}{${corpo}}`;
}

// Faz `const` e `let` do topo virarem `var`, para as variáveis
// continuarem existindo entre um comando e outro (como no DevTools).
function prepararCodigo(codigo: string): string {
    return codigo.replace(/(^|[;\n])(\s*)(?:const|let)\s+/g, "$1$2var ");
}

// Busca o código-fonte .ts para mostrar com os tipos e modificadores originais.
async function mostrarFontes(destino: HTMLElement, fontes: string[]): Promise<void> {
    const blocos = await Promise.all(
        fontes.map(async (caminho) => {
            const nome = caminho.split("/").pop() ?? caminho;
            try {
                const resposta = await fetch(caminho);
                if (!resposta.ok) throw new Error(String(resposta.status));
                const codigo = (await resposta.text()).trimEnd();
                return `<p class="pg-file">${escapar(nome)}</p><pre>${destacar(codigo)}</pre>`;
            } catch {
                return `<p class="pg-file">${escapar(nome)}</p><pre class="pg-muted">Não foi possível carregar o arquivo.</pre>`;
            }
        }),
    );
    destino.innerHTML = blocos.join("");
}

export function criarPlayground({ alvo, classes, fontes = [], exemplos = [] }: OpcoesPlayground): void {
    if (!alvo) throw new Error("Elemento do playground não encontrado.");

    const registros: Registro[] = classes.map((item) => {
        // Aceita `{ classe, view }`, `{ classe }` ou a própria classe.
        const { classe, view = padraoView } = typeof item === "function" ? { classe: item } : item;
        const instancias: object[] = [];
        const proxy = new Proxy(classe, {
            construct(alvoClasse, args, novoAlvo) {
                const objeto = Reflect.construct(alvoClasse, args, novoAlvo) as object;
                instancias.push(objeto);
                return objeto;
            },
        });
        CLASSES_ORIGINAIS.set(proxy, classe);
        globais[classe.name] = proxy;
        return { classe, view, instancias };
    });

    alvo.classList.add("playground");
    alvo.innerHTML = `
        <h2>Prática</h2>
        <p class="pg-intro">
            Digite comandos no console abaixo ou no DevTools do navegador. Cada objeto
            criado aparece no palco e reage às mudanças nos seus atributos.
        </p>
        <p class="pg-intro">
            O console executa o JavaScript gerado pelo TypeScript. Tipos, interfaces e os
            modificadores <code>private</code> e <code>protected</code> só são checados no editor
            e no <code>npm run typecheck</code>, então aqui eles não bloqueiam nada.
        </p>

        <div class="pg-stage">
            <p class="pg-empty">Nenhum objeto ainda. Crie um no console.</p>
        </div>

        <div class="pg-console">
            <div class="pg-bar">
                <span>Console</span>
                <button type="button" class="pg-link" data-limpar>Limpar</button>
            </div>
            <div class="pg-log" role="log"></div>
            <div class="pg-chips"></div>
            <form class="pg-input">
                <textarea rows="1" spellcheck="false" autocapitalize="off"
                    aria-label="Comando" placeholder="Digite um comando e aperte Enter"></textarea>
                <button type="submit" class="pg-btn">Executar</button>
            </form>
        </div>

        <details class="pg-code" open>
            <summary>Código da classe</summary>
            <div class="pg-sources">
                ${registros
                    .map(({ classe }) => `<pre>${destacar(Function.prototype.toString.call(classe))}</pre>`)
                    .join("")}
            </div>
        </details>
    `;

    if (fontes.length) {
        void mostrarFontes(alvo.querySelector<HTMLElement>(".pg-sources")!, fontes);
    }

    const palco = alvo.querySelector<HTMLElement>(".pg-stage")!;
    const vazio = alvo.querySelector<HTMLElement>(".pg-empty")!;
    const log = alvo.querySelector<HTMLElement>(".pg-log")!;
    const chips = alvo.querySelector<HTMLElement>(".pg-chips")!;
    const form = alvo.querySelector<HTMLFormElement>(".pg-input")!;
    const campo = form.querySelector("textarea")!;

    // Console
    function escrever(tipo: string, html: string): void {
        const linha = document.createElement("div");
        linha.className = `pg-line ${tipo}`;
        linha.innerHTML = `<span class="pg-line-text">${html}</span>`;
        log.append(linha);
        log.scrollTop = log.scrollHeight;
    }

    const tiposConsole = { log: "log", info: "log", warn: "aviso", error: "erro" } as const;
    for (const [metodo, tipo] of Object.entries(tiposConsole) as Array<[keyof typeof tiposConsole, string]>) {
        const original = console[metodo].bind(console);
        console[metodo] = (...args: unknown[]) => {
            original(...args);
            escrever(tipo, args.map((a) => (typeof a === "string" ? escapar(a) : formatar(a))).join(" "));
        };
    }

    const historico: string[] = [];
    let posicao = 0;

    function executar(codigo: string): void {
        if (!codigo.trim()) return;

        escrever("entrada", destacar(codigo));
        historico.push(codigo);
        posicao = historico.length;

        try {
            const resultado: unknown = (0, eval)(prepararCodigo(codigo));
            escrever("saida", formatar(resultado));
        } catch (erro) {
            const { name, message } = erro instanceof Error ? erro : new Error(String(erro));
            escrever("erro", escapar(`Uncaught ${name}: ${message}`));
        }

        renderizar();
    }

    function ajustarAltura(): void {
        campo.style.height = "auto";
        campo.style.height = `${campo.scrollHeight}px`;
    }

    form.addEventListener("submit", (evento) => {
        evento.preventDefault();
        executar(campo.value);
        campo.value = "";
        ajustarAltura();
    });

    campo.addEventListener("input", ajustarAltura);

    campo.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter" && !evento.shiftKey) {
            evento.preventDefault();
            form.requestSubmit();
            return;
        }

        const antes = campo.value.slice(0, campo.selectionStart);
        const depois = campo.value.slice(campo.selectionEnd);

        if (evento.key === "ArrowUp" && !antes.includes("\n") && posicao > 0) {
            evento.preventDefault();
            campo.value = historico[--posicao];
            ajustarAltura();
        } else if (evento.key === "ArrowDown" && !depois.includes("\n") && posicao < historico.length) {
            evento.preventDefault();
            campo.value = historico[++posicao] ?? "";
            ajustarAltura();
        }
    });

    for (const exemplo of exemplos) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "pg-chip";
        botao.textContent = exemplo;
        botao.addEventListener("click", () => executar(exemplo));
        chips.append(botao);
    }

    alvo.querySelector("[data-limpar]")!.addEventListener("click", () => {
        log.replaceChildren();
        campo.focus();
    });

    log.addEventListener("click", () => {
        if (!getSelection()?.toString()) campo.focus();
    });

    // Palco
    const cartoes = new Map<object, Cartao>();

    // Procura, a partir das variáveis globais, quem ainda aponta para cada objeto.
    // Segue arrays e atributos públicos até alguns níveis (ex.: `lista[0]`, `banco.conta`).
    // Campos privados (#) não são visíveis daqui de fora.
    function nomesDasVariaveis(): Map<object, string> {
        const nomes = new Map<object, string>();
        let fila: Array<[unknown, string]> = [];

        for (const chave of Object.keys(window)) {
            if (GLOBAIS_INICIAIS.has(chave)) continue;
            fila.push([globais[chave], chave]);
        }

        for (let nivel = 0; nivel < 4 && fila.length; nivel++) {
            const proxima: Array<[unknown, string]> = [];
            for (const [valor, caminho] of fila) {
                if (!valor || typeof valor !== "object" || nomes.has(valor)) continue;
                nomes.set(valor, caminho);
                for (const [chave, filho] of Object.entries(valor)) {
                    const sufixo = Array.isArray(valor) ? `[${chave}]` : `.${chave}`;
                    proxima.push([filho, caminho + sufixo]);
                }
            }
            fila = proxima;
        }

        return nomes;
    }

    // Tempo que um objeto sem referência fica no palco antes de sair.
    const ESPERA_COLETA = 5000;

    // O palco é o último a segurar o objeto: ao soltar, o garbage collector pode recolhê-lo.
    function coletar(objeto: object, cartao: Cartao, instancias: object[]): void {
        cartoes.delete(objeto);
        instancias.splice(instancias.indexOf(objeto), 1);
        cartao.figura.classList.add("pg-saindo");
        cartao.figura.addEventListener("animationend", () => cartao.figura.remove(), { once: true });
        console.info(`Um objeto ${objeto.constructor.name} ficou sem referência e saiu do palco.`);
    }

    function renderizar(): void {
        const nomes = nomesDasVariaveis();
        const agora = Date.now();

        // Objetos criados fora do console (ex.: no main.ts) também entram no palco,
        // desde que alguma variável global aponte para eles.
        // Com herança, um Aluno também é instanceof Pessoa. O objeto entra só no registro
        // da classe mais específica, para ganhar um único card com a view certa.
        for (const objeto of nomes.keys()) {
            if (registros.some(({ instancias }) => instancias.includes(objeto))) continue;

            const candidatos = registros.filter(({ classe }) => objeto instanceof classe);
            const registro = candidatos.find(
                (r) => !candidatos.some((outro) => outro !== r && outro.classe.prototype instanceof r.classe),
            );
            registro?.instancias.push(objeto);
        }

        for (const { classe, view, instancias } of registros) {
            for (const objeto of [...instancias]) {
                let cartao = cartoes.get(objeto);

                if (!cartao) {
                    const figura = document.createElement("figure");
                    figura.className = "pg-card";
                    figura.innerHTML = `
                        <div class="pg-figure"></div>
                        <figcaption>
                            <span class="pg-name"></span>
                            <span class="pg-class">${escapar(classe.name)}</span>
                        </figcaption>
                    `;
                    const elemento = view.criar();
                    figura.querySelector(".pg-figure")!.append(elemento);
                    palco.append(figura);
                    cartao = { figura, elemento, nome: figura.querySelector<HTMLElement>(".pg-name")!, orfaoDesde: null };
                    cartoes.set(objeto, cartao);
                }

                const nome = nomes.get(objeto);

                if (nome === undefined) {
                    cartao.orfaoDesde ??= agora;
                    if (agora - cartao.orfaoDesde >= ESPERA_COLETA) {
                        coletar(objeto, cartao, instancias);
                        continue;
                    }
                } else {
                    cartao.orfaoDesde = null;
                }

                cartao.figura.classList.toggle("pg-orfao", nome === undefined);
                const rotulo = nome ?? "sem referência";
                if (cartao.nome.textContent !== rotulo) cartao.nome.textContent = rotulo;

                try {
                    view.atualizar(cartao.elemento, objeto, { nome, executar });
                } catch (erro) {
                    console.warn(erro);
                }
            }
        }

        vazio.hidden = cartoes.size > 0;
    }

    // Atualiza sempre, para refletir também o que for digitado no DevTools.
    setInterval(renderizar, 250);
    renderizar();
}
