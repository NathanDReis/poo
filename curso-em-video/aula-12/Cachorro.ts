import { Mamifero } from "./Mamifero.ts";

export class Cachorro extends Mamifero {
    constructor(peso: number, idade: number, corPelo: string) {
        super(peso, idade, 4, corPelo);
    }

    public enterrarOsso(): void {
        console.log("Enterrando um osso");
    }

    public abanarRabo(): void {
        console.log("Abanando o rabo");
    }

    // Sobreposição: o cachorro não emite um "som de mamífero" genérico.
    public override emitirSom(): void {
        console.log("Au! Au! Au!");
    }
}
