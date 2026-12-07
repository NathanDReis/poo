import { Gafanhoto } from "../aula-14/Gafanhoto.ts";
import { Video } from "../aula-14/Video.ts";

export class Visualizacao {
    // Agregação
    private _espectador: Gafanhoto;
    private _filme: Video;

    constructor(espectador: Gafanhoto, filme: Video) {
        this._espectador = espectador;
        this._filme = filme;

        // Gero os dados da visualização
        this._espectador.viuMaisUm();
        this._filme.novaView();
    }

    get espectador(): Gafanhoto {
        return this._espectador;
    }
    get filme(): Video {
        return this._filme;
    }

    // Sobrecarga overload
    public avaliar(): void;
    public avaliar(nota: number): void;
    public avaliar(nota: { percentual: number }): void;
    public avaliar(nota?: number | { percentual: number }): void {
        if (nota === undefined) {
            // avaliar(). Com `!nota`, a nota 0 também cairia aqui.
            this._filme.receberNota(5);
        }
        else if (typeof nota === "number") {
            // avaliar(nota) a partir de uma nota. Valor é um número
            if (!Number.isFinite(nota) || nota < 0 || nota > 10) {
                throw new Error("A nota deve ser um número entre 0 e 10.");
            }

            this._filme.receberNota(nota);
        }
        else {
            // avaliar(nota) a partir de um percentual. Valor é { percentual }
            if (!Number.isFinite(nota.percentual) || nota.percentual < 0 || nota.percentual > 100) {
                throw new Error("O percentual deve ser um número entre 0 e 100.");
            }

            this._filme.receberNota(nota.percentual / 10);
        }
    }
}