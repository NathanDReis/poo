// Playground interativo das aulas.
// Mostra o código da classe, um console parecido com o DevTools e um "palco"
// onde cada objeto criado ganha uma representação visual que reage às mudanças.

const GLOBAIS_INICIAIS = new Set(Object.keys(window));

// Liga cada classe exposta no console (um Proxy) à classe original.
const CLASSES_ORIGINAIS = new WeakMap();

const TOKENS =
    /(\/\/.*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b(class|extends|constructor|return|if|else|this|new|throw|get|set|static|export|import|from|const|let|var|function|true|false|null|undefined)\b|(\b\d+(?:\.\d+)?\b)|(#[A-Za-z_$][\w$]*)/g;

const CLASSES_TOKEN = ["pg-com", "pg-str", "pg-kw", "pg-num", "pg-priv"];

function escapar(texto) {
    return String(texto)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
}

function span(classe, texto) {
    return `<span class="${classe}">${escapar(texto)}</span>`;
}

export function destacar(codigo) {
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
function propriedades(obj) {
    const props = Object.entries(obj);
    const vistos = new Set(props.map(([chave]) => chave));
    let proto = Object.getPrototypeOf(obj);

    while (proto && proto !== Object.prototype) {
        for (const [chave, desc] of Object.entries(Object.getOwnPropertyDescriptors(proto))) {
            if (!desc.get || vistos.has(chave)) continue;
            vistos.add(chave);
            try {
                props.push([chave, obj[chave]]);
            } catch {
                // getter que lança erro é ignorado
            }
        }
        proto = Object.getPrototypeOf(proto);
    }

    return props;
}

function formatar(valor, profundidade = 0) {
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
            if (CLASSES_ORIGINAIS.has(valor)) valor = CLASSES_ORIGINAIS.get(valor);
            const fonte = Function.prototype.toString.call(valor);
            return fonte.startsWith("class")
                ? `${span("pg-kw", "class")} ${escapar(valor.name)}`
                : `${span("pg-kw", "ƒ")} ${escapar(valor.name || "anônima")}()`;
        }
    }

    if (valor instanceof Error) return escapar(`${valor.name}: ${valor.message}`);

    if (Array.isArray(valor)) {
        if (profundidade > 1) return `Array(${valor.length})`;
        return `[${valor.map((item) => formatar(item, profundidade + 1)).join(", ")}]`;
    }

    const nome = valor.constructor?.name;
    const prefixo = nome && nome !== "Object" ? `${escapar(nome)} ` : "";

    if (profundidade > 1) return `${prefixo}{…}`;

    const corpo = propriedades(valor)
        .map(([chave, v]) => `${span("pg-key", chave)}: ${formatar(v, profundidade + 1)}`)
        .join(", ");

    return `${prefixo}{${corpo}}`;
}

// Faz `const` e `let` do topo virarem `var`, para as variáveis
// continuarem existindo entre um comando e outro (como no DevTools).
function prepararCodigo(codigo) {
    return codigo.replace(/(^|[;\n])(\s*)(?:const|let)\s+/g, "$1$2var ");
}

export function criarPlayground({ alvo, classes, exemplos = [] }) {
    const registros = classes.map(({ classe, view }) => {
        const instancias = [];
        const proxy = new Proxy(classe, {
            construct(alvoClasse, args, novoAlvo) {
                const objeto = Reflect.construct(alvoClasse, args, novoAlvo);
                instancias.push(objeto);
                return objeto;
            },
        });
        CLASSES_ORIGINAIS.set(proxy, classe);
        window[classe.name] = proxy;
        return { classe, view, instancias };
    });

    alvo.classList.add("playground");
    alvo.innerHTML = `
        <h2>Prática</h2>
        <p class="pg-intro">
            Digite comandos no console abaixo ou no DevTools do navegador. Cada objeto
            criado aparece no palco e reage às mudanças nos seus atributos.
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
            ${registros
                .map(({ classe }) => `<pre>${destacar(Function.prototype.toString.call(classe))}</pre>`)
                .join("")}
        </details>
    `;

    const palco = alvo.querySelector(".pg-stage");
    const vazio = alvo.querySelector(".pg-empty");
    const log = alvo.querySelector(".pg-log");
    const chips = alvo.querySelector(".pg-chips");
    const form = alvo.querySelector(".pg-input");
    const campo = form.querySelector("textarea");

    // Console
    function escrever(tipo, html) {
        const linha = document.createElement("div");
        linha.className = `pg-line ${tipo}`;
        linha.innerHTML = `<span class="pg-line-text">${html}</span>`;
        log.append(linha);
        log.scrollTop = log.scrollHeight;
    }

    const tiposConsole = { log: "log", info: "log", warn: "aviso", error: "erro" };
    for (const [metodo, tipo] of Object.entries(tiposConsole)) {
        const original = console[metodo].bind(console);
        console[metodo] = (...args) => {
            original(...args);
            escrever(tipo, args.map((a) => (typeof a === "string" ? escapar(a) : formatar(a))).join(" "));
        };
    }

    const historico = [];
    let posicao = 0;

    function executar(codigo) {
        if (!codigo.trim()) return;

        escrever("entrada", destacar(codigo));
        historico.push(codigo);
        posicao = historico.length;

        try {
            const resultado = (0, eval)(prepararCodigo(codigo));
            escrever("saida", formatar(resultado));
        } catch (erro) {
            escrever("erro", escapar(`Uncaught ${erro.name}: ${erro.message}`));
        }

        renderizar();
    }

    function ajustarAltura() {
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

    alvo.querySelector("[data-limpar]").addEventListener("click", () => {
        log.replaceChildren();
        campo.focus();
    });

    log.addEventListener("click", () => {
        if (!getSelection().toString()) campo.focus();
    });

    // Palco
    const cartoes = new Map();

    function nomesDasVariaveis() {
        const nomes = new Map();
        for (const chave of Object.keys(window)) {
            if (GLOBAIS_INICIAIS.has(chave)) continue;
            const valor = window[chave];
            if (valor && typeof valor === "object" && !nomes.has(valor)) nomes.set(valor, chave);
        }
        return nomes;
    }

    function renderizar() {
        const nomes = nomesDasVariaveis();

        for (const { classe, view, instancias } of registros) {
            for (const objeto of instancias) {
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
                    figura.querySelector(".pg-figure").append(elemento);
                    palco.append(figura);
                    cartao = { figura, elemento, nome: figura.querySelector(".pg-name") };
                    cartoes.set(objeto, cartao);
                }

                const nome = nomes.get(objeto) ?? "(sem variável)";
                if (cartao.nome.textContent !== nome) cartao.nome.textContent = nome;

                try {
                    view.atualizar(cartao.elemento, objeto);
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
