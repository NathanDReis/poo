export class ContaBancaria {
    private _saldo: number;

    constructor() {
        this._saldo = 0.0;
    }

    public get saldo(): number {
        return this._saldo;
    }

    public depositar(valor: number): void {
        if (valor < 0) {
            throw new Error("Não conseguimos depositar este valor.");
        }

        this._saldo += valor;
        console.log(`Valor ${valor} depositado.`);
    }

    public sacar(valor: number): number {
        if (this._saldo < valor) {
            throw new Error("Este valor excede o saldo disponível.");
        }

        this._saldo -= valor;
        console.log(`Valor ${valor} sacado.`);

        return valor;
    }
}
