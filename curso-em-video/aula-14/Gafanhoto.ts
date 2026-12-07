import { Pessoa } from "./Pessoa.ts";
import { sexo } from "./Sexo.type.ts";

export class Gafanhoto extends Pessoa {
    private _login: boolean;
    private _totAssistido: number;

    constructor(nome: string, idade: number, sexo: sexo) {
        super(nome, idade, sexo);
        this._login = false;
        this._totAssistido = 0;
    }

    get login(): boolean {
        return this._login;
    }
    set login(login: boolean) {
        this._login = login;
    }
    get totAssistido(): number {
        return this._totAssistido;
    }

    viuMaisUm(): void {
        if (!this._login) {
            throw new Error("Você não está logado no momento.");
        }

        this._totAssistido += 1;
    }
}