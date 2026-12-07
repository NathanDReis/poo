import { Video } from "../aula-14/Video.ts";
import { Gafanhoto } from "../aula-14/Gafanhoto.ts";
import { Visualizacao } from "./Visualizacao.ts";
import { criarPlayground } from "../playground/playground.ts";
import { videoView } from "../playground/views/video.ts";
import { gafanhotoView } from "../playground/views/gafanhoto.ts";
import { visualizacaoView } from "../playground/views/visualizacao.ts";

// Vídeos e gafanhotos são os mesmos da aula 14. A Visualizacao liga os dois.
const v: Video[] = [];
const g: Gafanhoto[] = [];

v.push(new Video("Aula 1 de POO"));
v.push(new Video("Aula 12 de PHP"));
v.push(new Video("Aula 15 de HTML5"));

g.push(new Gafanhoto("Jubileu", 22, "M"));
g.push(new Gafanhoto("Creuza", 12, "F"));

// Só quem está logado assiste: o construtor da Visualizacao chama viuMaisUm().
g[0].login = true;
g[1].login = true;

// Agregação: a visualização recebe um gafanhoto e um vídeo que já existem.
// O mesmo gafanhoto pode assistir a vários vídeos, e o mesmo vídeo pode ter vários espectadores.
const vis: Visualizacao[] = [];
vis.push(new Visualizacao(g[0], v[2]));
vis.push(new Visualizacao(g[0], v[1]));
vis.push(new Visualizacao(g[1], v[0]));

// vis[0].avaliar("10");      // Erro: nenhuma assinatura de avaliar() recebe texto.
// vis[0].avaliar(8, 50);     // Erro: nenhuma assinatura recebe dois números.

// Variáveis de um módulo não ficam visíveis no console.
// Expor em `window` permite usar os arrays no playground e mostra os objetos no palco.
Object.assign(window, { v, g, vis });

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [
        { classe: Visualizacao, view: visualizacaoView },
        { classe: Video, view: videoView },
        { classe: Gafanhoto, view: gafanhotoView },
    ],
    fontes: [
        "./Visualizacao.ts",
        "../aula-14/AcoesVideo.interface.ts",
        "../aula-14/Video.ts",
        "../aula-14/Sexo.type.ts",
        "../aula-14/Pessoa.ts",
        "../aula-14/Gafanhoto.ts",
    ],
    exemplos: [
        "vis[0].avaliar()",
        "vis[1].avaliar(8)",
        "vis[2].avaliar({ percentual: 85 })",
        "vis[0].avaliar(11)",
        "vis.push(new Visualizacao(g[1], v[2]))",
        'g.push(new Gafanhoto("Maria", 30, "F"))',
        "vis.push(new Visualizacao(g[2], v[0]))",
        "g[2].login = true",
        "vis.push(new Visualizacao(g[2], v[0]))",
    ],
});
