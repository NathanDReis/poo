// Representação visual do Gafanhoto (projeto das aulas 14 e 15): o crachá da Pessoa com
// a situação do login, a experiência e o total de vídeos assistidos. Como a classe herda
// de Pessoa, a view também herda: usa a `criarPessoaView` e só acrescenta o que é dela.
//
// Lê `login` (boolean: logado ou não), `experiencia` e `totAssistido`. Desconectado, o
// crachá fica apagado. Os botões "Entrar" e "Sair" usam o setter (`g1.login = true`) e
// "Viu mais um" chama `viuMaisUm()`. O `ganharExp()` é protected, então fica sem botão:
// só a própria classe e as subclasses deveriam chamá-lo.

import { criarPessoaView, type PessoaVisivel } from "./pessoa.ts";

export interface GafanhotoVisivel extends PessoaVisivel {
    login?: boolean;
    experiencia?: number;
    totAssistido?: number;
}

const numero = (valor: unknown): number => Number(valor) || 0;

export const gafanhotoView = criarPessoaView<GafanhotoVisivel>({
    cor: "mint",
    situacao: (g) => (g.login ? { texto: "🟢 Logado", ativo: true } : { texto: "Desconectado", ativo: false }),
    detalhes: (g) => {
        const assistidos = numero(g.totAssistido);
        return [
            `⭐ ${numero(g.experiencia)} XP`,
            `🎬 ${assistidos} ${assistidos === 1 ? "vídeo assistido" : "vídeos assistidos"}`,
        ];
    },
    acoes: [
        { rotulo: "Entrar", chamada: "login = true", desabilitada: (g) => Boolean(g.login) },
        { rotulo: "Sair", chamada: "login = false", desabilitada: (g) => !g.login },
        { rotulo: "Viu mais um", chamada: "viuMaisUm()" },
    ],
});
