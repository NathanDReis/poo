// Representação visual do Professor da aula 10: o crachá da Pessoa com especialidade e salário.
// Herda da view da Pessoa o avatar, a idade e o botão "Aniversário".
// O botão de aumento manda `<nome>.receberAumento(500)` e a etiqueta do salário pisca.

import { criarPessoaView, type PessoaVisivel } from "./pessoa.ts";

export interface ProfessorVisivel extends PessoaVisivel {
    getEspecialidade?: string;
    getSalario?: number;
    especialidade?: string;
    salario?: number;
}

const AUMENTO = 500;

const reais = (valor: number): string => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const professorView = criarPessoaView<ProfessorVisivel>({
    cor: "sky",
    avatares: { F: "👩‍🏫", M: "👨‍🏫" },
    detalhes: (professor) => [
        String(professor.getEspecialidade ?? professor.especialidade ?? "?"),
        `Salário ${reais(Number(professor.getSalario ?? professor.salario) || 0)}`,
    ],
    acoes: [{ rotulo: `Aumento de ${reais(AUMENTO)}`, chamada: `receberAumento(${AUMENTO})` }],
});
