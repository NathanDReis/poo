import { Lutador } from "../aula-07/Lutador.ts";
import { Luta } from "./Luta.ts";
import { criarPlayground } from "../playground/playground.ts";
import { lutadorView } from "../playground/views/lutador.ts";
import { lutaView } from "../playground/views/luta.ts";

// Os mesmos 6 lutadores da aula 07.
const lutadores: Lutador[] = [
    new Lutador("Pretty Boy", "França", 31, 1.75, 68.9, 0, 0, 0),
    new Lutador("Putscript", "Brasil", 29, 1.68, 57.8, 0, 0, 0),
    new Lutador("Snapshadow", "EUA", 35, 1.65, 80.9, 0, 0, 0),
    new Lutador("Dead Code", "Austrália", 28, 1.93, 81.6, 0, 0, 0),
    new Lutador("UFOCobol", "Brasil", 37, 1.7, 119.3, 0, 0, 0),
    new Lutador("Nerdaart", "EUA", 30, 1.81, 105.7, 0, 0, 0),
];

// A Luta "tem um" desafiado e "tem um" desafiante (agregação).
// Pretty Boy e Putscript são da categoria Leve, então a luta é aprovada.
const uec01 = new Luta();
uec01.marcarLuta(lutadores[0], lutadores[1], 10);

// Variáveis de um módulo não ficam visíveis no console.
// Expor em `window` permite usar `lutadores` e `uec01` no playground e mostra os objetos no palco.
Object.assign(window, { lutadores, uec01 });

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [
        { classe: Luta, view: lutaView },
        { classe: Lutador, view: lutadorView },
    ],
    fontes: ["./Luta.ts", "../aula-07/Lutador.ts"],
    exemplos: [
        "uec01.lutar()",
        "const uec02 = new Luta()",
        "uec02.marcarLuta(lutadores[2], lutadores[3], 5)",
        "uec02.marcarLuta(lutadores[2], lutadores[3])",
        "uec02.marcarLuta(lutadores[4], lutadores[4])",
        "uec02.marcarLuta(lutadores[0], lutadores[5])",
        "uec02.lutar()",
    ],
});
