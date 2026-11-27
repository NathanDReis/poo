import { Caneta } from "./Caneta.js";
import { criarPlayground } from "../../playground/playground.js";
import { canetaView } from "../../playground/views/caneta.js";

criarPlayground({
    alvo: document.querySelector("#playground"),
    classes: [{ classe: Caneta, view: canetaView }],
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
