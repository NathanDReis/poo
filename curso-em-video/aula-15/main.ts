import { Video } from "../aula-14/Video.ts";
import { Gafanhoto } from "../aula-14/Gafanhoto.ts";
// import { Visualizacao } from "./Visualizacao.ts";
import { criarPlayground } from "../playground/playground.ts";
import { videoView } from "../playground/views/video.ts";
import { gafanhotoView } from "../playground/views/gafanhoto.ts";
import { criarVisualizacaoView } from "../playground/views/visualizacao.ts";

// Vídeos e gafanhotos são os mesmos da aula 14. A Visualizacao liga os dois.
const v: Video[] = [];
const g: Gafanhoto[] = [];

v.push(new Video("Aula 1 de POO"));
v.push(new Video("Aula 12 de PHP"));
v.push(new Video("Aula 15 de HTML5"));

g.push(new Gafanhoto("Jubileu", 22, "M"));
g.push(new Gafanhoto("Creuza", 12, "F"));
g[0].login = true;
g[1].login = true;

// Agregação: a visualização recebe um gafanhoto e um vídeo que já existem.
// Descomente quando a classe Visualizacao estiver pronta.
// const vis: Visualizacao[] = [];
// vis.push(new Visualizacao(g[0], v[2]));
// vis.push(new Visualizacao(g[0], v[1]));
// vis.push(new Visualizacao(g[1], v[0]));

// Variáveis de um módulo não ficam visíveis no console.
// Expor em `window` permite usar os arrays no playground e mostra os objetos no palco.
Object.assign(window, { v, g /* , vis */ });

// Os botões da ficha da visualização. Ajuste as chamadas para as assinaturas de
// avaliar() que você criar. Botão de método que a classe não tem fica escondido.
const visualizacaoView = criarVisualizacaoView([
    { rotulo: "avaliar()", chamada: "avaliar()" },
    { rotulo: "avaliar(8)", chamada: "avaliar(8)" },
]);

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [
        // { classe: Visualizacao, view: visualizacaoView },
        { classe: Video, view: videoView },
        { classe: Gafanhoto, view: gafanhotoView },
    ],
    fontes: [
        // "./Visualizacao.ts",
        "../aula-14/AcoesVideo.interface.ts",
        "../aula-14/Video.ts",
        "../aula-14/Sexo.type.ts",
        "../aula-14/Pessoa.ts",
        "../aula-14/Gafanhoto.ts",
    ],
    exemplos: [
        "v[0].play()",
        "v[0].like()",
        "g[0].viuMaisUm()",
        // "vis[0].avaliar()",
        // "vis[1].avaliar(8)",
        // "vis.push(new Visualizacao(g[1], v[2]))",
    ],
});
