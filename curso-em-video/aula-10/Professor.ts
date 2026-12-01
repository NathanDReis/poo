import { Pessoa, type sexos } from "./Pessoa.ts";

export class Professor extends Pessoa {
    private especialidade: string;
    private salario: number;

    constructor(nome: string, idade: number, sexo: sexos, especialidade: string, salario: number) {
        super(nome, idade, sexo);

        if (!Number.isFinite(salario) || salario <= 0) {
            throw new Error("Não é possível dar um salário com este valor.");
        }

        this.especialidade = especialidade;
        this.salario = salario;
    }

    public receberAumento(valor: number): void {
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error(`${this.nome} não pôde receber este aumento, pois o valor não é válido.`);
        }

        this.salario += valor;
    }

    public get getEspecialidade(): string {
        return this.especialidade;
    }

    public get getSalario(): number {
        return this.salario;
    }
}