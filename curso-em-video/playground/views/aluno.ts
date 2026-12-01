// Representação visual do Aluno da aula 10: o crachá da Pessoa com matrícula e curso.
// Herda da view da Pessoa o avatar, a idade e o botão "Aniversário", como a classe
// Aluno herda da Pessoa. Quando a matrícula é cancelada, o crachá fica apagado.

import { criarPessoaView, type PessoaVisivel } from "./pessoa.ts";

export interface AlunoVisivel extends PessoaVisivel {
    getMatricula?: number;
    getCurso?: string;
    getMatriculado?: boolean;
    matricula?: number;
    curso?: string;
    matriculado?: boolean;
}

const matriculado = (aluno: AlunoVisivel): boolean => Boolean(aluno.getMatriculado ?? aluno.matriculado);

export const alunoView = criarPessoaView<AlunoVisivel>({
    cor: "mint",
    avatares: { F: "👩‍🎓", M: "👨‍🎓" },
    detalhes: (aluno) => [
        `Matrícula ${aluno.getMatricula ?? aluno.matricula ?? "?"}`,
        String(aluno.getCurso ?? aluno.curso ?? "?"),
    ],
    situacao: (aluno) =>
        matriculado(aluno) ? { texto: "Matriculado", ativo: true } : { texto: "Matrícula cancelada", ativo: false },
    acoes: [
        {
            rotulo: "Cancelar matrícula",
            chamada: "cancelarMatricula()",
            desabilitada: (aluno) => !matriculado(aluno),
        },
    ],
});
