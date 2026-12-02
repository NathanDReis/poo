// Representação visual do Aluno e do Bolsista da aula 11.
// O Aluno é o crachá da Pessoa com matrícula, curso e o botão "Pagar mensalidade".
// O Bolsista estende o Aluno: ganha a etiqueta da bolsa e o botão "Renovar bolsa".
// O botão de mensalidade é o mesmo nos dois, mas a mensagem no console muda, porque
// o Bolsista sobrescreve o pagarMensalidade.

import { criarPessoaView, type AcaoPessoa, type ExtensaoPessoa, type PessoaVisivel } from "./pessoa.ts";

export interface AlunoMensalidadeVisivel extends PessoaVisivel {
    getMatricula?: number;
    getCurso?: string;
    matricula?: number;
    curso?: string;
}

export interface BolsistaVisivel extends AlunoMensalidadeVisivel {
    getBolsa?: number;
    bolsa?: number;
}

const detalhesAluno = (aluno: AlunoMensalidadeVisivel): string[] => [
    `Matrícula ${aluno.getMatricula ?? aluno.matricula ?? "?"}`,
    String(aluno.getCurso ?? aluno.curso ?? "?"),
];

const pagar: AcaoPessoa<AlunoMensalidadeVisivel> = { rotulo: "Pagar mensalidade", chamada: "pagarMensalidade()" };

const extensaoAluno: ExtensaoPessoa<AlunoMensalidadeVisivel> = {
    cor: "mint",
    avatares: { F: "👩‍🎓", M: "👨‍🎓" },
    detalhes: detalhesAluno,
    acoes: [pagar],
};

export const alunoMensalidadeView = criarPessoaView(extensaoAluno);

export const bolsistaView = criarPessoaView<BolsistaVisivel>({
    ...extensaoAluno,
    cor: "sky",
    detalhes: (bolsista) => [...detalhesAluno(bolsista), `Bolsa ${bolsista.getBolsa ?? bolsista.bolsa ?? "?"}%`],
    acoes: [pagar, { rotulo: "Renovar bolsa", chamada: "renovarBolsa()" }],
});
