import { Mamifero } from "./Mamifero.ts";
import { Reptil } from "./Reptil.ts";
import { Peixe } from "./Peixe.ts";
import { Ave } from "./Ave.ts";
import { Canguru } from "./Canguru.ts";
import { Cachorro } from "./Cachorro.ts";
import { Tartaruga } from "./Tartaruga.ts";
import { Galinha } from "./Galinha.ts";
import { criarPlayground } from "../playground/playground.ts";
import {
    aveView,
    cachorroView,
    canguruView,
    galinhaView,
    mamiferoView,
    peixeView,
    reptilView,
    tartarugaView,
} from "../playground/views/animal.ts";

// Um objeto de cada classe concreta. O Animal é abstrato e não entra aqui.
const m1 = new Mamifero(85.3, 2, 4, "marrom");
const r1 = new Reptil(3.5, 3, 0, "verde");
const p1 = new Peixe(0.35, 1, "dourada");
const a1 = new Ave(0.89, 2, "azul");
const c1 = new Canguru(55.3, 3, "castanho");
const k1 = new Cachorro(9.4, 5, "bege");
const t1 = new Tartaruga(12.5, 40, "cinza");
const g1 = new Galinha(2.95, 2, "branca");

// new Animal(10, 1, 4);   // Erro: Cannot create an instance of an abstract class.

// Variáveis de um módulo não ficam visíveis no console.
// Expor em `window` permite usar os objetos no playground e mostra cada um no palco.
Object.assign(window, { m1, r1, p1, a1, c1, k1, t1, g1 });

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    // Das classes mais específicas para as mais genéricas: o Canguru também é um
    // Mamifero, então precisa vir antes para ganhar o card próprio.
    classes: [
        { classe: Canguru, view: canguruView },
        { classe: Cachorro, view: cachorroView },
        { classe: Tartaruga, view: tartarugaView },
        { classe: Galinha, view: galinhaView },
        { classe: Mamifero, view: mamiferoView },
        { classe: Reptil, view: reptilView },
        { classe: Peixe, view: peixeView },
        { classe: Ave, view: aveView },
    ],
    fontes: [
        "./Animal.ts",
        "./Mamifero.ts",
        "./Reptil.ts",
        "./Peixe.ts",
        "./Ave.ts",
        "./Canguru.ts",
        "./Cachorro.ts",
        "./Tartaruga.ts",
        "./Galinha.ts",
    ],
    exemplos: [
        "m1.locomover()",
        "c1.locomover()",
        "m1.emitirSom()",
        "k1.emitirSom()",
        "r1.locomover()",
        "t1.locomover()",
        "a1.locomover()",
        "g1.locomover()",
        "[m1, r1, p1, a1, c1, k1, t1, g1].forEach((animal) => animal.locomover())",
        "p1.soltarBolha()",
        "c1.usarBolsa()",
        "g1.ciscar()",
        "g1.fazerNinho()",
    ],
});
