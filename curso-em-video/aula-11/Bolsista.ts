import { Aluno } from "./Aluno.ts";
import { type sexos } from "./Pessoa.ts";

export class Bolsista extends Aluno {
    #bolsaPercentual: number = 0;
    #bolsaAtiva: boolean = true;

    constructor(nome: string, idade: number, sexo: sexos, matricula: number, curso: string, percentual: number) {
        super(nome, idade, sexo, matricula, curso);

        this.bolsaPercentual = percentual;
    }

    public get bolsaPercentual(): number {
        return this.#bolsaPercentual;
    }

    public set bolsaPercentual(valor: number) {
        if (Number.isNaN(valor) || valor < 1 || valor > 100) {
            throw new Error("O valor deve estar entre 1 e 100");
        }

        this.#bolsaPercentual = valor;
    }

    public get bolsaAtiva(): boolean {
        return this.#bolsaAtiva;
    }

    public renovarBolsa(): void {
        this.#bolsaAtiva = true;
    }

    public cancelarBolsa(): void {
        this.#bolsaAtiva = false;
    }

    public override pagarMensalidade(): void {
        if (!this.#bolsaAtiva) {
            console.log(`${this.nome} é bolsista! Mas a bolsa não está ativa.`);
            console.log("Renove a bolsa ou pague a mensalidade completa.");
            return;
        }
        
        console.log(`${this.nome} é bolsista! Pagamento facilitado.`);
        console.log(`Bolsa de ${this.bolsaPercentual}%`);
    }
}