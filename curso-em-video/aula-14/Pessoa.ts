import { type sexo } from "./Sexo.type.ts";

export abstract class Pessoa {
    protected nome: string;
    protected idade: number;
    protected sexo: sexo;
    protected experiencia: number;

    constructor(nome: string, idade: number, sexo: sexo) {
        this.nome = nome;
        this.idade = idade;
        this.sexo = sexo;
        this.experiencia = 0;
    }

    protected ganharExp(): void {
        this.experiencia += 1;
    }
}