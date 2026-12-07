// Ficha do Cachorro da aula 13: a ficha comum dos animais e, embaixo, um formulário para
// cada assinatura de reagir(). Cada formulário monta a chamada com os valores digitados,
// mostra o código antes de enviar e roda o comando no console do playground. Fica fácil
// ver a sobrecarga: o nome do método é sempre o mesmo, e o que muda são os argumentos.

import type { ContextoView, View } from "../playground.ts";
import { type AnimalVisivel, criarAnimalView, falar, pelo } from "./animal.ts";

interface Assinatura {
    // Como a assinatura aparece no Cachorro.ts.
    assinatura: string;
    campos: string;
    // Monta a chamada sem o nome da variável, ex.: `reagir("Olá")`.
    // Devolve null quando algum campo está vazio ou inválido.
    chamada(form: HTMLFormElement): string | null;
}

function campo(form: HTMLFormElement, nome: string): HTMLInputElement {
    return form.elements.namedItem(nome) as HTMLInputElement;
}

function numero(form: HTMLFormElement, nome: string): number | null {
    const valor = campo(form, nome).valueAsNumber;
    return Number.isFinite(valor) ? valor : null;
}

const ASSINATURAS: Assinatura[] = [
    {
        assinatura: "reagir(frase: string)",
        campos: `<input name="frase" type="text" value="Olá" aria-label="Frase" placeholder="Frase">`,
        chamada: (form) => `reagir(${JSON.stringify(campo(form, "frase").value)})`,
    },
    {
        assinatura: "reagir(hora: number, min: number)",
        campos: `
            <span class="reagir-par"><input name="hora" type="number" min="0" max="23" value="9" aria-label="Hora">
            <span aria-hidden="true">h</span></span>
            <span class="reagir-par"><input name="min" type="number" min="0" max="59" value="30" aria-label="Minutos">
            <span aria-hidden="true">min</span></span>
        `,
        chamada: (form) => {
            const hora = numero(form, "hora");
            const min = numero(form, "min");
            return hora === null || min === null ? null : `reagir(${hora}, ${min})`;
        },
    },
    {
        assinatura: "reagir(dono: boolean)",
        campos: `<label><input name="dono" type="checkbox" checked> É o dono</label>`,
        chamada: (form) => `reagir(${campo(form, "dono").checked})`,
    },
    {
        assinatura: "reagir(pessoa: { idade: number; peso: number })",
        campos: `
            <span class="reagir-par"><input name="idade" type="number" min="0" value="3" aria-label="Idade">
            <span aria-hidden="true">anos</span></span>
            <span class="reagir-par"><input name="peso" type="number" min="0" step="0.1" value="8" aria-label="Peso">
            <span aria-hidden="true">kg</span></span>
        `,
        chamada: (form) => {
            const idade = numero(form, "idade");
            const peso = numero(form, "peso");
            return idade === null || peso === null ? null : `reagir({ idade: ${idade}, peso: ${peso} })`;
        },
    },
];

const base = criarAnimalView<AnimalVisivel>({ emoji: "🐕", titulo: "Cachorro", cor: "peach", detalhes: pelo });

// Contexto mais recente de cada ficha (nome da variável e como rodar comandos).
const contextos = new WeakMap<HTMLElement, ContextoView>();

// Atualiza a prévia e o botão de um formulário conforme os campos e o nome da variável.
function atualizarLinha(form: HTMLFormElement, item: Assinatura, nome: string | undefined): void {
    const chamada = item.chamada(form);
    const previa = form.querySelector<HTMLElement>(".reagir-chamada")!;
    const texto = chamada ? `${nome ?? "?"}.${chamada}` : "Preencha os campos";
    if (previa.textContent !== texto) previa.textContent = texto;

    form.querySelector<HTMLButtonElement>("button")!.disabled = !chamada || !nome;
    form.querySelectorAll("input").forEach((entrada) => {
        entrada.disabled = !nome;
    });
}

export const cachorroReagirView: View<AnimalVisivel> = {
    criar() {
        const el = base.criar();
        const caixa = document.createElement("div");
        caixa.className = "reagir-comandos";

        for (const item of ASSINATURAS) {
            const form = document.createElement("form");
            form.className = "reagir-linha";
            form.innerHTML = `
                <code class="reagir-assinatura">${item.assinatura}</code>
                <span class="reagir-campos">${item.campos}</span>
                <button type="submit">Reagir</button>
                <code class="reagir-chamada"></code>
            `;

            form.addEventListener("input", () => atualizarLinha(form, item, contextos.get(el)?.nome));
            form.addEventListener("submit", (evento) => {
                evento.preventDefault();
                const contexto = contextos.get(el);
                const chamada = item.chamada(form);
                if (contexto && chamada) falar(el, contexto, chamada);
            });

            caixa.append(form);
        }

        el.append(caixa);
        return el;
    },

    atualizar(el, animal, contexto) {
        base.atualizar(el, animal, contexto);
        contextos.set(el, contexto);

        el.querySelectorAll<HTMLFormElement>(".reagir-linha").forEach((form, i) => {
            atualizarLinha(form, ASSINATURAS[i]!, contexto.nome);
        });
    },
};
