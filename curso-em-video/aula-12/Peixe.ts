import { Animal } from "./Animal.ts";

export class Peixe extends Animal {
    private corEscama: string;

    constructor(peso: number, idade: number, corEscama: string) {
        super(peso, idade, 0);

        this.corEscama = corEscama;
    }

    public override locomover(): void {
        console.log("Nadando");
    }
    public override alimentar(): void {
        console.log("Comendo substâncias");
    }
    public override emitirSom(): void {
        console.log("Peixe não faz som");
    }
    
    public soltarBolha(): void {
        console.log("Soltou uma bolha");
    }
}
