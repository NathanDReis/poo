import { Pessoa, type sexos } from "./Pessoa.ts";

type cursos = "Medicina" | "Engenharia" | "Pedagogia" | "Advocacia" | "Informática";

export class Aluno extends Pessoa {
    private matricula: number;
    private curso: cursos;
    private matriculado: boolean;

    constructor(nome: string, idade: number, sexo: sexos, matricula: number, curso: cursos) {
        super(nome, idade, sexo);

        if (!Number.isInteger(matricula) || matricula < 0) {
            throw new Error("Matrícula deve ser um número inteiro não negativo.");
        }

        this.matricula = matricula;
        this.curso = curso;
        this.matriculado = true;
    }
    
    public cancelarMatricula(): void {
        if (!this.matriculado) {
            throw new Error(`A matrícula de ${this.nome} já foi cancelada.`);
        }

        console.log(`Matrícula de ${this.nome} foi cancelada.`);
        this.matriculado = false;
    }

    public get getMatricula(): number {
        return this.matricula;
    }

    public get getCurso(): cursos {
        return this.curso;
    }

    public get getMatriculado(): boolean {
        return this.matriculado;
    }
}