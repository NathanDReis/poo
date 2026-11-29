import { Caneta } from "./Caneta.ts";
import { criarPlayground } from "../playground/playground.ts";
import { canetaView } from "../playground/views/caneta.ts";

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [{ classe: Caneta, view: canetaView }],
    fontes: ["./Caneta.ts"],
    exemplos: [
        "const caneta = new Caneta()",
        'caneta.cor = "vermelho"',
        'caneta.modelo = "BIC Cristal"',
        "caneta.rabiscar()",
        "caneta.tampar()",
        "caneta.destampar()",
        "caneta.recarregar()",
    ],
});
