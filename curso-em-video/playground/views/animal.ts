// Representação visual dos animais das aulas 12 e 13: uma ficha com emoji, peso, idade e membros.
// Os botões "Locomover", "Alimentar" e "Emitir som" existem em toda ficha, porque os
// métodos estão em todo Animal. A mensagem que cada um produz depende da classe do
// objeto: é o polimorfismo aparecendo no palco. A última mensagem fica num balão.
//
// `criarAnimalView` monta a ficha e aceita uma extensão, como a `criarPessoaView`:
// cada subclasse só acrescenta o que é dela (emoji, cor, detalhes e botões extras).

import type { ContextoView, View } from "../playground.ts";

export interface AnimalVisivel {
    peso?: number;
    idade?: number;
    membros?: number;
    corPelo?: string;
    corEscama?: string;
    corPena?: string;
}

export interface AcaoAnimal {
    rotulo: string;
    // Chamada sem o nome da variável, ex.: "locomover()".
    chamada: string;
}

export interface ExtensaoAnimal<T> {
    emoji: string;
    // Nome do tipo de animal, mostrado como título da ficha.
    titulo: string;
    // Modificador de cor da ficha (mint, sky, peach). Sem ele, fica lavanda.
    cor?: string;
    detalhes?(objeto: T): string[];
    acoes?: AcaoAnimal[];
}

const ACOES_ANIMAL: AcaoAnimal[] = [
    { rotulo: "Locomover", chamada: "locomover()" },
    { rotulo: "Alimentar", chamada: "alimentar()" },
    { rotulo: "Emitir som", chamada: "emitirSom()" },
];

function trocarTexto(el: Element, seletor: string, texto: string): void {
    const alvo = el.querySelector(seletor)!;
    if (alvo.textContent !== texto) alvo.textContent = texto;
}

function animar(el: HTMLElement, classe: string): void {
    el.classList.remove(classe);
    void el.offsetWidth;
    el.classList.add(classe);
}

// Roda o comando e guarda o que ele escreveu com console.log, para mostrar no balão.
function capturarFala(contexto: ContextoView, codigo: string): string {
    const falas: string[] = [];
    const original = console.log;
    console.log = (...args: unknown[]) => {
        falas.push(args.map(String).join(" "));
        original(...args);
    };
    try {
        contexto.executar(codigo);
    } finally {
        console.log = original;
    }
    return falas.join(" · ");
}

export function criarAnimalView<T extends AnimalVisivel>(extensao: ExtensaoAnimal<T>): View<T> {
    const acoes = [...ACOES_ANIMAL, ...(extensao.acoes ?? [])];
    const contextos = new WeakMap<HTMLElement, ContextoView>();

    return {
        criar() {
            const el = document.createElement("article");
            el.className = "pessoa animal";
            if (extensao.cor) el.dataset.cor = extensao.cor;
            el.innerHTML = `
                <span class="pessoa-avatar" aria-hidden="true"></span>
                <span class="pessoa-identidade">
                    <strong class="pessoa-nome"></strong>
                    <span class="pessoa-info"></span>
                </span>
                <span class="animal-fala" aria-live="polite" hidden></span>
                <span class="pessoa-detalhes"></span>
                <span class="pessoa-acoes"></span>
            `;

            const fala = el.querySelector<HTMLElement>(".animal-fala")!;
            const botoes = el.querySelector(".pessoa-acoes")!;
            for (const acao of acoes) {
                const botao = document.createElement("button");
                botao.type = "button";
                botao.textContent = acao.rotulo;
                botao.addEventListener("click", () => {
                    const contexto = contextos.get(el);
                    if (!contexto?.nome) return;
                    const texto = capturarFala(contexto, `${contexto.nome}.${acao.chamada}`);
                    if (!texto) return;
                    fala.hidden = false;
                    fala.textContent = texto;
                    animar(fala, "mudou");
                    animar(el.querySelector<HTMLElement>(".pessoa-avatar")!, "agindo");
                });
                botoes.append(botao);
            }

            return el;
        },

        atualizar(el, animal, contexto) {
            contextos.set(el, contexto);

            const idade = Number(animal.idade) || 0;
            const membros = Number(animal.membros) || 0;

            trocarTexto(el, ".pessoa-avatar", extensao.emoji);
            trocarTexto(el, ".pessoa-nome", extensao.titulo);
            trocarTexto(
                el,
                ".pessoa-info",
                `${animal.peso ?? "?"} kg · ${idade} ${idade === 1 ? "ano" : "anos"} · ${membros} ${membros === 1 ? "membro" : "membros"}`,
            );

            const detalhes = extensao.detalhes?.(animal) ?? [];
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

            el.querySelectorAll<HTMLButtonElement>(".pessoa-acoes button").forEach((botao) => {
                botao.disabled = !contexto.nome;
            });
        },
    };
}

const pelo = (a: AnimalVisivel) => [`Pelo ${a.corPelo ?? "?"}`];
const escama = (a: AnimalVisivel) => [`Escamas ${a.corEscama ?? "?"}`];
const pena = (a: AnimalVisivel) => [`Penas ${a.corPena ?? "?"}`];

export const mamiferoView = criarAnimalView({ emoji: "🐻", titulo: "Mamífero", cor: "peach", detalhes: pelo });
export const reptilView = criarAnimalView({ emoji: "🐍", titulo: "Réptil", cor: "mint", detalhes: escama });
export const peixeView = criarAnimalView({
    emoji: "🐟",
    titulo: "Peixe",
    cor: "sky",
    detalhes: escama,
    acoes: [{ rotulo: "Soltar bolha", chamada: "soltarBolha()" }],
});
export const aveView = criarAnimalView({
    emoji: "🦜",
    titulo: "Ave",
    detalhes: pena,
    acoes: [{ rotulo: "Fazer ninho", chamada: "fazerNinho()" }],
});
export const galinhaView = criarAnimalView({
    emoji: "🐔",
    titulo: "Galinha",
    detalhes: pena,
    acoes: [
        { rotulo: "Fazer ninho", chamada: "fazerNinho()" },
        { rotulo: "Ciscar", chamada: "ciscar()" }
    ],
});
export const canguruView = criarAnimalView({
    emoji: "🦘",
    titulo: "Canguru",
    cor: "peach",
    detalhes: pelo,
    acoes: [{ rotulo: "Usar bolsa", chamada: "usarBolsa()" }],
});
export const cachorroView = criarAnimalView({
    emoji: "🐕",
    titulo: "Cachorro",
    cor: "peach",
    detalhes: pelo,
    acoes: [
        { rotulo: "Enterrar osso", chamada: "enterrarOsso()" },
        { rotulo: "Abanar rabo", chamada: "abanarRabo()" },
    ],
});
export const tartarugaView = criarAnimalView({ emoji: "🐢", titulo: "Tartaruga", cor: "mint", detalhes: escama });

// Aula 13: Lobo e Cachorro. Os botões de "reagir" mostram a sobrecarga: o mesmo método
// com argumentos de tipos diferentes, cada um com uma reação.
export const loboView = criarAnimalView({ emoji: "🐺", titulo: "Lobo", cor: "sky", detalhes: pelo });
export const cachorroReagirView = criarAnimalView({
    emoji: "🐕",
    titulo: "Cachorro",
    cor: "peach",
    detalhes: pelo,
    acoes: [
        { rotulo: 'reagir("Olá")', chamada: 'reagir("Olá")' },
        { rotulo: 'reagir("Vai embora")', chamada: 'reagir("Vai embora")' },
        { rotulo: "reagir(9, 30)", chamada: "reagir(9, 30)" },
        { rotulo: "reagir(20, 0)", chamada: "reagir(20, 0)" },
        { rotulo: "reagir(true)", chamada: "reagir(true)" },
        { rotulo: "reagir(false)", chamada: "reagir(false)" },
        { rotulo: "reagir({ idade: 3, peso: 8 })", chamada: "reagir({ idade: 3, peso: 8 })" },
        { rotulo: "reagir({ idade: 30, peso: 70 })", chamada: "reagir({ idade: 30, peso: 70 })" },
    ],
});
