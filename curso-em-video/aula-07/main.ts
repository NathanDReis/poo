import { Lutador } from "./Lutador.ts";
import { criarPlayground } from "../playground/playground.ts";
import { lutadorView } from "../playground/views/lutador.ts";

// Os 6 lutadores do Ultra Emoji Combat, guardados em um vetor.
const lutadores: Lutador[] = [
    new Lutador("Pretty Boy", "França", 31, 1.75, 68.9, 11, 2, 1),
    new Lutador("Putscript", "Brasil", 29, 1.68, 57.8, 14, 2, 3),
    new Lutador("Snapshadow", "EUA", 35, 1.65, 80.9, 12, 2, 1),
    new Lutador("Dead Code", "Austrália", 28, 1.93, 81.6, 13, 0, 2),
    new Lutador("UFOCobol", "Brasil", 37, 1.7, 119.3, 5, 4, 3),
    new Lutador("Nerdaart", "EUA", 30, 1.81, 105.7, 12, 2, 4),
];

// Variáveis de um módulo não ficam visíveis no console.
// Expor o vetor em `window` permite usar `lutadores` no playground e mostra os objetos no palco.
Object.assign(window, { lutadores });

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [{ classe: Lutador, view: lutadorView }],
    fontes: ["./Lutador.ts"],
    exemplos: [
        "lutadores[0].apresentar()",
        "lutadores[0].ganharLuta()",
        "lutadores[1].perderLuta()",
        "lutadores[2].empatarLuta()",
        "lutadores.map(l => l.getCategoria)",
        "const novo = new Lutador('Novato', 'Portugal', 22, 1.78, 75, 0, 0, 0)",
    ],
});
