import { Pessoa, type sexos } from "./Pessoa.ts";

export class Aluno extends Pessoa { 
    #matricula: number = 0;
    #curso: string = "";

    constructor(
        nome: string, 
        idade: number, 
        sexo: sexos, 
        matricula: number,
        curso: string,
    ) {
        super(nome, idade, sexo);

        this.matricula = matricula;
        this.curso = curso;
    }

    public get matricula(): number {
        return this.#matricula;
    }
    public set matricula(valor: number) {
        if (!Number.isFinite(valor) || valor < 0) {
            throw new Error("O valor da matrícula deve ser inteiro não negativo.");
        }

        this.#matricula = valor;
    }

    public get curso(): string {
        return this.#curso;
    }
    public set curso(valor: string) {
        this.#curso = valor;
    }

    public pagarMensalidade(): void {
        console.log("Pagando mensalidade do aluno.");
    }
}