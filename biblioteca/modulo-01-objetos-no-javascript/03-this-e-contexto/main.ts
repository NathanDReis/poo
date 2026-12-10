import { Cronometro } from "./Cronometro.ts";
import { criarPlayground } from "../../../curso-em-video/playground/playground.ts";

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [Cronometro],
    fontes: ["./Cronometro.ts"],
    exemplos: [
        "const c = new Cronometro()",
        "c.iniciar()",
        "c.segundos",
        "window.segundos",
        "c.parar()",
        "c.zerar()",
        "const z = c.zerar",
        "z()",
        "Object.hasOwn(c, 'tick')",
        "Object.hasOwn(Cronometro.prototype, 'tick')",
        "const c2 = new Cronometro()",
        "c.tick === c2.tick",
    ],
});
