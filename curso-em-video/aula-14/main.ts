import { Video } from "./Video.ts";
import { Gafanhoto } from "./Gafanhoto.ts";
import { criarPlayground } from "../playground/playground.ts";
import { videoView } from "../playground/views/video.ts";
import { gafanhotoView } from "../playground/views/gafanhoto.ts";

// Vídeos e gafanhotos do projeto prático. Por enquanto eles não se conhecem:
// a ligação entre os dois fica para a próxima aula.
const v: Video[] = [];
const g: Gafanhoto[] = [];

v.push(new Video("Aula 1 de POO"));
v.push(new Video("Aula 12 de PHP"));
v.push(new Video("Aula 15 de HTML5"));

g.push(new Gafanhoto("Jubileu", 22, "M"));
g.push(new Gafanhoto("Creuza", 12, "F"));

// new Pessoa("Ana", 30, "F");   // Erro: Cannot create an instance of an abstract class.
// g[0].ganharExp();             // Erro: ganharExp é protected, só a classe e as subclasses chamam.

// Variáveis de um módulo não ficam visíveis no console.
// Expor em `window` permite usar `v` e `g` no playground e mostra os objetos no palco.
Object.assign(window, { v, g });

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [
        { classe: Video, view: videoView },
        { classe: Gafanhoto, view: gafanhotoView },
    ],
    fontes: ["./AcoesVideo.interface.ts", "./Video.ts", "./Sexo.type.ts", "./Pessoa.ts", "./Gafanhoto.ts"],
    exemplos: [
        "v[0].play()",
        "v[0].like()",
        "v[0].pause()",
        "g[0].viuMaisUm()",
        "g[0].login = true",
        "g[0].viuMaisUm()",
        'v.push(new Video("Aula 2 de POO"))',
        'g.push(new Gafanhoto("Maria", 30, "F"))',
    ],
});
