// Representação visual do Funcionario da aula 10: o crachá da Pessoa com setor e situação.
// Herda da view da Pessoa o avatar, a idade e o botão "Aniversário".
// O botão manda `<nome>.mudarTrabalho()`. De folga, o crachá fica apagado.

import { criarPessoaView, type PessoaVisivel } from "./pessoa.ts";

export interface FuncionarioVisivel extends PessoaVisivel {
    getSetor?: string;
    getTrabalhando?: boolean;
    setor?: string;
    trabalhando?: boolean;
}

export const funcionarioView = criarPessoaView<FuncionarioVisivel>({
    cor: "peach",
    avatares: { F: "👩‍💼", M: "👨‍💼" },
    detalhes: (funcionario) => [`Setor: ${funcionario.getSetor ?? funcionario.setor ?? "?"}`],
    situacao: (funcionario) =>
        (funcionario.getTrabalhando ?? funcionario.trabalhando)
            ? { texto: "Trabalhando", ativo: true }
            : { texto: "De folga", ativo: false },
    acoes: [{ rotulo: "Mudar trabalho", chamada: "mudarTrabalho()" }],
});
