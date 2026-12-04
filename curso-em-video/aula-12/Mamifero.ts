import { Animal } from "./Animal.ts";

export class Mamifero extends Animal {
    private corPelo: string;
    
    constructor(peso: number, idade: number, membros: number, corPelo: string) {
        super(peso, idade, membros);

        this.corPelo = corPelo;
    }

    public override locomover(): void {
        console.log("Correndo");
    }
    public override alimentar(): void {
        console.log("Mamando");
    }
    public override emitirSom(): void {
        console.log("Som de Mamífero");
    }
}
