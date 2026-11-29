import { Controlador } from "./Controlador";

export class ControleRemoto implements Controlador {
    private _volume: number;
    private _ligado: boolean;
    private _tocando: boolean;
    private _mudo: boolean;

    constructor() {
        this._volume = 50;
        this._ligado = false;
        this._tocando = false;
        this._mudo = false;
    }

    get volume(): number {
        return this._volume;
    }
    private set volume(valor: number) {
        this._volume += valor;
    }

    get ligado(): boolean {
        return this._ligado;
    }
    private set ligado(valor) {
        this._ligado = valor;
    } 

    get tocando(): boolean {
        return this._tocando;
    }
    private set tocando(valor) {
        this._tocando = valor;
    }

    get mudo(): boolean {
        return this._mudo;
    }
    private set mudo(valor) {
        this._mudo = valor;
    }

    ligar(): void {
        this._ligado = true;
    }
    desligar(): void {
        this.ligado = false;
    }
    abrirMenu(): void {
        throw new Error("Method not implemented.");
    }
    fecharMenu(): void {
        throw new Error("Method not implemented.");
    }
    maisVolume(): void {
        this.volume += 5;
    }
    menosVolume(): void {
        this.volume -= 5;
    }
    ligarMudo(): void {
        this.mudo = true;
    }
    desligarMudo(): void {
        this.mudo = false;
    }
    play(): void {
        this.tocando = true;
    }
    pause(): void {
        this.tocando = false;
    }

}
