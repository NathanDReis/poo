export class ContaBancaria {
    #saldo = 0.0;

    constructor() {
        this.#saldo = 0.0;
    }

    depositar(valor) {
        if (valor < 0) {
            throw new Error("Não conseguimos depositar este valor.");
        }

        this.#saldo += valor;
        console.log(`Valor ${valor} depositado.`);
    }

    sacar(valor) {
        if (this.#saldo < valor) {
            throw new Error("Este valor excede o saldo disponível.");
        }

        this.#saldo -= valor;
        console.log(`Valor ${valor} sacado.`);

        return valor;
    }

    get saldo() {
        return this.#saldo;
    }
}
