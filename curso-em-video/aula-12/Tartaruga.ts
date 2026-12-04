import { Reptil } from "./Reptil.ts";

export class Tartaruga extends Reptil {
    constructor(peso: number, idade: number, corEscama: string) {
        super(peso, idade, 4, corEscama);
    }

    // Sobreposição: a tartaruga anda em vez de rastejar.
    public override locomover(): void {
        console.log("Andando beeem devagar");
    }
}
