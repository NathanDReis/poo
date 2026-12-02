import { Aluno } from "./Aluno.ts";

export class Bolsista extends Aluno {
    #bolsa: number = 0;

    public renovarBolsa() {

    }

    public override pagarMensalidade(): void {
        
    }
}