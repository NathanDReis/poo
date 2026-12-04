import { Animal } from "./Animal.ts";

export class Ave extends Animal {
    private corPena: string ;

    constructor(peso: number, idade: number, corPena: string) {
        super(peso, idade, 2);

        this.corPena = corPena;
    }

    public override locomover(): void {
        console.log("Voando");
    }
    public override alimentar(): void {
        console.log("Comendo frutas");
    }
    public override emitirSom(): void {
        console.log("Som de Ave");
    }

    public fazerNinho(): void {
        console.log("Construiu um ninho");
    }
}
