import { Lobo } from "./Lobo.ts";

export class Cachorro extends Lobo {
    public override emitirSom(): void { // Mesma assinatura das superclasses
        console.log("Au!Au!Au!");
    }

    // Overload ou sobrecarga
    // 1. Assinaturas: só declaração, sem corpo. É o que quem chama enxerga.
    public reagir(frase: string): void;
    public reagir(hora: number, min: number): void;
    public reagir(dono: boolean): void;
    // (idade: number, peso: number) seria igual a (hora: number, min: number),
    // então idade e peso chegam juntos num objeto.
    public reagir(pessoa: { idade: number; peso: number }): void;

    // 2. Implementação: um corpo só, que aceita todas as assinaturas acima.
    // O primeiro parâmetro é a união dos tipos. O segundo só existe no horário, por isso é opcional.
    public reagir(valor: string | number | boolean | { idade: number; peso: number }, min?: number): void {
        if (typeof valor === "string") {
            // reagir(frase): aqui `valor` é string
            valor = valor.toLowerCase();
            if (valor === "toma comida" || valor === "olá") {
                console.log("Abanar e latir");
            }
            else {
                console.log("Rosnar");
            }
        } else if (typeof valor === "number") {
            // reagir(hora, min): aqui `valor` é a hora e `min` são os minutos
            if (valor < 12) {
                console.log("Abanar");
            }
            else if (valor >= 18) {
                console.log("Ignorar");
            }
            else {
                console.log("Abanar e Latir");
            }
        } else if (typeof valor === "boolean") {
            // reagir(dono): aqui `valor` é boolean
            if (valor) {
                console.log("Abanar");
            }
            else {
                console.log("Rosnar e latir");
            }
        } else {
            // reagir(pessoa): aqui `valor` é { idade, peso }
            if (valor.idade < 5) {
                if (valor.peso < 10) {
                    console.log("Abanar");
                }
                else {
                    console.log("Latir");
                }
            }
            else {
                if (valor.peso < 10) {
                    console.log("Rosnar");
                }
                else {
                    console.log("Ignorar");
                }
            }
        }
    }
}