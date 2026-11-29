export class ContaBancaria {
    private saldo: number = 0.0;

    public depositar(valor: number): void {
        if (valor < 0) {
            throw new Error("Não conseguimos depositar este valor.");
        }

        this.saldo += valor;
        console.log(`Valor ${valor} depositado.`);
    }

    public sacar(valor: number): number {
        if (this.saldo < valor) {
            throw new Error("Este valor excede o saldo disponível.");
        }

        this.saldo -= valor;
        console.log(`Valor ${valor} sacado.`);

        return valor;
    }
}
