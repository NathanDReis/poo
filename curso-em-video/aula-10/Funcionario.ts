import { Pessoa, type sexos } from "./Pessoa.ts";

export class Funcionario extends Pessoa {
    private setor: string;
    private trabalhando: boolean;

    constructor(nome: string, idade: number, sexo: sexos, setor: string, trabalhando: boolean) {
        super(nome, idade, sexo);
        this.setor = setor;
        this.trabalhando = trabalhando;
    }

    public mudarTrabalho(): void {
        this.trabalhando = !this.trabalhando;
    }

    public get getSetor(): string {
        return this.setor;
    }

    public get getTrabalhando(): boolean {
        return this.trabalhando;
    }
}