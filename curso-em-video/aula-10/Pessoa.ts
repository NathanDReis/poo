export type sexos = "M" | "F";

export class Pessoa {
    protected nome: string;
    protected idade: number;
    protected sexo: sexos;

    constructor(nome: string, idade: number, sexo: sexos) {
        if (!Number.isInteger(idade) || idade < 0) {
            throw new Error("Idade deve ser um número inteiro não negativo.");
        }

        this.nome = nome;
        this.idade = idade;
        this.sexo = sexo;
    }

    public fazerAniversario(): void {
        this.idade += 1;
        console.log(`${this.nome} acaba de completar ${this.idade} anos.`);
    }

    public get getNome(): string {
        return this.nome;
    }

    public get getIdade(): number {
        return this.idade;
    }

    public get getSexo(): sexos {
        return this.sexo;
    }
}