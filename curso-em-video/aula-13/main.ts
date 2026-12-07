import { Mamifero } from "../aula-12/Mamifero.ts";
import { Lobo } from "./Lobo.ts";
import { Cachorro } from "./Cachorro.ts";
import { criarPlayground } from "../playground/playground.ts";
import { loboView, mamiferoView } from "../playground/views/animal.ts";
import { cachorroReagirView } from "../playground/views/cachorro-reagir.ts";

// Lobo e Cachorro não têm construtor próprio: usam o do Mamifero (peso, idade, membros, corPelo).
const m1 = new Mamifero(85.3, 2, 4, "marrom");
const l1 = new Lobo(40.2, 6, 4, "cinza");
const c1 = new Cachorro(9.4, 5, 4, "bege");

// c1.reagir(12);          // Erro: nenhuma assinatura recebe só um número.
// c1.reagir("Olá", 10);   // Erro: nenhuma assinatura recebe texto e número.

// Variáveis de um módulo não ficam visíveis no console.
// Expor em `window` permite usar os objetos no playground e mostra cada um no palco.
Object.assign(window, { m1, l1, c1 });

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    // Das classes mais específicas para as mais genéricas: o Cachorro também é um
    // Lobo e um Mamifero, então precisa vir antes para ganhar a ficha própria.
    classes: [
        { classe: Cachorro, view: cachorroReagirView },
        { classe: Lobo, view: loboView },
        { classe: Mamifero, view: mamiferoView },
    ],
    fontes: ["../aula-12/Animal.ts", "../aula-12/Mamifero.ts", "./Lobo.ts", "./Cachorro.ts"],
    exemplos: [
        "m1.emitirSom()",
        "l1.emitirSom()",
        "c1.emitirSom()",
        "[m1, l1, c1].forEach((animal) => animal.emitirSom())",
        'c1.reagir("Toma comida")',
        'c1.reagir("Sai daqui")',
        "c1.reagir(11, 45)",
        "c1.reagir(14, 20)",
        "c1.reagir(21, 0)",
        "c1.reagir(true)",
        "c1.reagir(false)",
        "c1.reagir({ idade: 3, peso: 12.5 })",
        "c1.reagir({ idade: 40, peso: 8 })",
    ],
});
