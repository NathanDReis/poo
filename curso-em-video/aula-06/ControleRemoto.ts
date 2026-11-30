import { Controlador } from "./Controlador.ts";

export class ControleRemoto implements Controlador {
    private _volume: number;
    private _ligado: boolean;
    private _tocando: boolean;
    private _mudo: boolean;
    private _menuAberto: boolean;
    private readonly _escalaVolume: {
        passo: number;
        min: number;
        max: number;
    }

    constructor() {
        this._volume = 50;
        this._ligado = false;
        this._tocando = false;
        this._mudo = false;
        this._menuAberto = false;
        this._escalaVolume = {
            passo: 10,
            min: 0,
            max: 100,
        }
    }

    get ligado(): boolean {
        return this._ligado;
    }
    get volume(): number {
        if (!this.ligado) return 0;

        return this._volume;
    }
    get tocando(): boolean {
        if (!this.ligado) return false;

        return this._tocando;
    }
    get mudo(): boolean {
        if (!this.ligado) return true;

        return this._mudo;
    }
    get menuAberto(): boolean {
        if (!this.ligado) return false;

        return this._menuAberto;
    }

    ligar(): void {
        if (this.ligado) {
            throw new Error("A TV já está ligada.");
        }

        console.log("Ligando...");
        this._ligado = true;
    }
    desligar(): void {
        if (!this.ligado) {
            throw new Error("A TV não está ligada.");
        }
        
        console.log("Desligando...");
        this.fecharMenu();
        this._ligado = false;
    }

    abrirMenu(): void {
        if (!this.ligado) {
            throw new Error("A TV não está ligada.");
        }

        this._menuAberto = true;
        console.log("Menu aberto.");
    }
    fecharMenu(): void {
        if (!this.ligado) {
            throw new Error("A TV não está ligada.");
        }

        this._menuAberto = false;
        console.log("Menu fechado.");
    }

    maisVolume(): void {
        if (!this.ligado) {
            throw new Error("A TV não está ligada.");
        }
        
        this._volume = Math.min(this._escalaVolume.max, this._volume + this._escalaVolume.passo);

        if (this.mudo) {
            this.desligarMudo();
        } 
        console.log("Mais volume.");
    }
    menosVolume(): void {
        if (!this.ligado) {
            throw new Error("A TV não está ligada.");
        }

        this._volume = Math.max(this._escalaVolume.min, this._volume - this._escalaVolume.passo);
        
        if (this.mudo) {
            this.desligarMudo();
        } 
        console.log("Menos volume.");
    }

    ligarMudo(): void {
        if (!this.ligado) {
            throw new Error("A TV não está ligada.");
        }
        
        this._mudo = true;
        console.log("Ligar o mudo.");
    }
    desligarMudo(): void {
        if (!this.ligado) {
            throw new Error("A TV não está ligada.");
        }

        this._mudo = false;
        console.log("Desligar o mudo.");
    }

    play(): void {
        if (!this.ligado) {
            throw new Error("A TV não está ligada.");
        }

        this._tocando = true;
        console.log("Play.");
    }
    pause(): void {
        if (!this.ligado) {
            throw new Error("A TV não está ligada.");
        }

        this._tocando = false;
        console.log("Pause.");
    }

}
