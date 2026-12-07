import { AcoesVideo } from "./AcoesVideo.interface.ts";

export class Video implements AcoesVideo {
    private _titulo: string;
    private _avaliacao: number;
    private _views: number;
    private _curtidas: number;
    private _reproduzindo: boolean;

    constructor(titulo: string) {
        this._titulo = titulo;
        this._avaliacao = 0;
        this._views = 0;
        this._curtidas = 0;
        this._reproduzindo = false;
    }

    get titulo(): string {
        return this._titulo;
    }
    get avaliacao(): number {
        return this._avaliacao;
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
}