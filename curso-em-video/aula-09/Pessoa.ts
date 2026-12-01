type sexos = "M" | "F";

export class Pessoa {
    private nome: string;
    private idade: number;
    private sexo: sexos;

    constructor(nome: string, idade: number, sexo: sexos) {
        this.nome = nome;
        this.idade = idade;
        this.sexo = sexo;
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

    public fazerAniversario(): void {
        this.idade += 1;
    }
}