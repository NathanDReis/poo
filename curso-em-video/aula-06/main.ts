import { ControleRemoto } from "./ControleRemoto.ts";
import { criarPlayground } from "../playground/playground.ts";
import { controleRemotoView } from "../playground/views/controle-remoto.ts";

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [{ classe: ControleRemoto, view: controleRemotoView }],
    fontes: ["./Controlador.ts", "./ControleRemoto.ts"],
    exemplos: [
        "const c = new ControleRemoto()",
        "c.ligar()",
        "c.desligar()",
        "c.abrirMenu()",
        "c.fecharMenu()",
        "c.maisVolume()",
        "c.menosVolume()",
        "c.ligarMudo()",
        "c.desligarMudo()",
        "c.play()",
        "c.pause()",
    ],
});
