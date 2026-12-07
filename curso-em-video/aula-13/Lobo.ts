import { Mamifero } from "../aula-12/Mamifero.ts";

export class Lobo extends Mamifero {
    public override emitirSom(): void { // Mesma assinatura das superclasses
        console.log("Auuuuuuuuuuuuuuuuuuuu!");
    }
}