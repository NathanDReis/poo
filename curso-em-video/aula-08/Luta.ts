import { Lutador } from "../aula-07/Lutador.ts";

export class Luta {
    private desafiado?: Lutador;
    private desafiante?: Lutador;
    private rounds: number = 1;
    private aprovada: boolean = false;

    public get getDesafiado(): Lutador | undefined {
        return this.desafiado;
    }
    public get getDesafiante(): Lutador | undefined {
        return this.desafiante;
    }

    public marcarLuta(lutadorDesafiado: Lutador, lutadorDesafiante: Lutador, roundsEscolhidos: number) {
        this.aprovada = false;
        this.desafiado = undefined;
        this.desafiante = undefined;

        if (lutadorDesafiado === lutadorDesafiante) {
            throw new Error("O mesmo lutador está como desafiante e desafiado.");
        }

        if (lutadorDesafiado.getCategoria !== lutadorDesafiante.getCategoria) {
            throw new Error("Os lutadores devem estar na mesma categoria.");
        }

        if (lutadorDesafiado.getCategoria === "Inválido") {
            throw new Error("Os lutadores não estão aptos para lutar.");
        }

        if (!roundsEscolhidos || roundsEscolhidos < 1 || !Number.isInteger(roundsEscolhidos)) {
            throw new Error("O número de rounds precisa ser um inteiro maior que 0.");
        }

        this.aprovada = true;
        this.desafiado = lutadorDesafiado;
        this.desafiante = lutadorDesafiante;
        this.rounds = roundsEscolhidos;
    }

    public lutar() {
        if (!this.aprovada) {
            throw new Error("A luta não pode acontecer.");
        }

        if (!this.desafiado || !this.desafiante) {
            throw new Error("Está faltando um dos lutadores.");
        }

        this.desafiado.apresentar();
        this.desafiante.apresentar();

        let pontosDesafiado = 0;
        let pontosDesafiante = 0;
        for (let i = 0; i < this.rounds; i++) {
            const random = Math.floor(Math.random() * 3);
            if (random === 2) {
                pontosDesafiante++;
            }
            else if (random === 1) {
                pontosDesafiado++;
            }
        }
        
        const resumo = `Pontuação: ${this.desafiado.getNome}: ${pontosDesafiado} | ${this.desafiante.getNome}: ${pontosDesafiante}`;
        const linha = "-".repeat(resumo.length);
        console.log("RESULTADO");

        if (pontosDesafiado > pontosDesafiante) {
            console.log(`${this.desafiado.getNome} venceu!`);
            this.desafiado.ganharLuta();
            this.desafiante.perderLuta();
        }
        else if (pontosDesafiado < pontosDesafiante) {
            console.log(`${this.desafiante.getNome} venceu!`);
            this.desafiado.perderLuta();
            this.desafiante.ganharLuta();
        } 
        else {
            console.log("Empate.");
            this.desafiado.empatarLuta();
            this.desafiante.empatarLuta();
        }
        
        console.log(linha);
        console.log(resumo);
        console.log(linha);
        
        this.aprovada = false;
    }
}