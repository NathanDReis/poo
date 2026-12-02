export type sexos = "M" | "F";

export abstract class Pessoa {
    #nome: string = "";
    #idade: number = 0;
    #sexo: sexos = "M";

    constructor(nome: string, idade: number, sexo: sexos) {
        this.nome = nome;
        this.idade = idade;
        this.sexo = sexo;
    }

    public get nome(): string {
        return this.#nome;
    }
    public set nome(valor: string) {
        this.#nome = valor;
    }

    public get idade(): number {
        return this.#idade;
    }
    public set idade(valor: number) {
        if (!Number.isFinite(valor) || valor < 0) {
            throw new Error(`A idade de ${this.nome} deve ser um inteiro não negativo.`);
        }

        this.#idade = valor;
    }

    public get sexo(): sexos {
        return this.#sexo;
    }
    public set sexo(valor: sexos) {
        if (!["M","F"].includes(valor)) {
            throw new Error("O sexo deve ser representado por 'M' (masculino) ou 'F' (feminino).");
        }

        this.#sexo = valor;
    }

    public fazerAniversario(): void {
        this.#idade += 1;
    }
}