import { Pessoa } from "./Pessoa.ts";
import { Aluno } from "./Aluno.ts";
import { Professor } from "./Professor.ts";
import { Funcionario } from "./Funcionario.ts";
import { criarPlayground } from "../playground/playground.ts";
import { pessoaView } from "../playground/views/pessoa.ts";
import { alunoView } from "../playground/views/aluno.ts";
import { professorView } from "../playground/views/professor.ts";
import { funcionarioView } from "../playground/views/funcionario.ts";

// Um objeto de cada classe, como no exemplo do vídeo.
const pessoa = new Pessoa("Pedro", 22, "M");
const pAluno = new Aluno("Maria", 25, "F", 1111, "Informática");
const pProfessor = new Professor("Cláudio", 50, "M", "Matemática", 4500);
const pFuncionario = new Funcionario("Fabiana", 32, "F", "Estoque", true);

// O contrário não vale: a superclasse não conhece os métodos das subclasses.
// pessoa.cancelarMatricula();      // Erro: Property 'cancelarMatricula' does not exist on type 'Pessoa'.
// pProfessor.mudarTrabalho();      // Erro: irmãs também não compartilham métodos entre si.

// Variáveis de um módulo não ficam visíveis no console.
// Expor em `window` permite usar os objetos no playground e mostra cada um no palco.
Object.assign(window, { pessoa, pAluno, pProfessor, pFuncionario });

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    // Cada objeto aparece com a classe mais específica: o Aluno ganha um card de Aluno,
    // não de Pessoa. As views das subclasses estendem o crachá da Pessoa.
    classes: [
        { classe: Aluno, view: alunoView },
        { classe: Professor, view: professorView },
        { classe: Funcionario, view: funcionarioView },
        { classe: Pessoa, view: pessoaView },
    ],
    fontes: ["./Pessoa.ts", "./Aluno.ts", "./Professor.ts", "./Funcionario.ts"],
    exemplos: [
        "pAluno.fazerAniversario()",
        "pAluno.cancelarMatricula()",
        "pProfessor.receberAumento(500)",
        "pFuncionario.mudarTrabalho()",
        "pessoa.cancelarMatricula()",
        "pAluno instanceof Pessoa",
        "pessoa instanceof Aluno",
        "Object.getPrototypeOf(Aluno) === Pessoa",
    ],
});
