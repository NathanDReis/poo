import { Animal } from "./Animal.ts";

export class Reptil extends Animal {
    private corEscama: string = "";

    constructor(peso: number, idade: number, membros: number, corEscama: string) {
        super(peso, idade, membros);

        this.corEscama = corEscama;
    }

    public override locomover(): void {
        console.log("Rastejando");
    }
    public override alimentar(): void {
        console.log("Comendo vegetais");
    }
    public override emitirSom(): void {
        console.log("Som de Réptil");
    }
}
