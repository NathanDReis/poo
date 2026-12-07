import { AcoesVideo } from "./AcoesVideo.interface.ts";

export class Video implements AcoesVideo {
    private _titulo: string;
    // A média é calculada na leitura: guardar a soma e a quantidade de notas
    // dá a cada nota o mesmo peso, não importa quantas já entraram.
    private _somaNotas: number;
    private _totalNotas: number;
    private _views: number;
    private _curtidas: number;
    private _reproduzindo: boolean;

    constructor(titulo: string) {
        this._titulo = titulo;
        this._somaNotas = 0;
        this._totalNotas = 0;
        this._views = 0;
        this._curtidas = 0;
        this._reproduzindo = false;
    }

    get titulo(): string {
        return this._titulo;
    }
    // Média das notas recebidas. Sem nenhuma nota, a avaliação é 0.
    get avaliacao(): number {
        return this._totalNotas === 0 ? 0 : this._somaNotas / this._totalNotas;
    }
    get views(): number {
        return this._views;
    }
    get curtidas(): number {
        return this._curtidas;
    }
    get reproduzindo(): boolean {
        return this._reproduzindo;
    }

    play(): void {
        if (this._reproduzindo) return;
        this._reproduzindo = true;
    }
    pause(): void {
        if (!this._reproduzindo) return;
        this._reproduzindo = false;
    }
    like(): void {
        this._curtidas += 1;
    }
    novaView(): void {
        this._views += 1;
    }
    receberNota(nota: number): void {
        this._somaNotas += nota;
        this._totalNotas += 1;
    }
}