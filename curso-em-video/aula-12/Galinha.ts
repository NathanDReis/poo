import { Ave } from "./Ave.ts";

export class Galinha extends Ave {
    constructor(peso: number, idade: number, corPena: string) {
        super(peso, idade, corPena);
    }

    public override alimentar(): void {
        console.log("Comendo milho");
    }
    public override locomover(): void {
        console.log("Andando");
    }
    public override emitirSom(): void {
        console.log("Pó pô pó? Pó pô?");
    }

    public ciscar(): void {
        console.log("Achei uma minhoca");
    }
}
