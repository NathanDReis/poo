import { Mamifero } from "./Mamifero.ts";

export class Canguru extends Mamifero {
    constructor(peso: number, idade: number, corPelo: string) {
        super(peso, idade, 4, corPelo);
    }

    public usarBolsa(): void {
        console.log("Usando a bolsa");
    }

    // Sobreposição: mesma assinatura do Mamifero, comportamento diferente.
    public override locomover(): void {
        console.log("Saltando");
    }
}
