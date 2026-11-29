type TipoConta = "CC" | "CP";

export class ContaBanco {
    #numConta?: number;
    #tipo?: TipoConta;
    #dono?: string;
    #saldo: number;
    #status: boolean;

    constructor(dono?: string) {
        this.#saldo = 0;
        this.#status = false;
        this.dono = dono;
    }

    get numConta(): number | undefined {
        return this.#numConta;
    }

    get tipo(): TipoConta | undefined {
        return this.#tipo;
    }

    get dono(): string | undefined {
        return this.#dono;
    }

    set dono(dono: string | undefined) {
        this.#dono = dono;
    }

    get saldo(): number {
        return this.#saldo;
    }

    get status(): boolean {
        return this.#status;
    }

    abrirConta(tipo: TipoConta): void {
        if (this.status) {
            console.log("Sua conta já está aberta");
            return;
        }

        // O console do playground não checa tipos, então a validação continua aqui.
        const tipoInformado = String(tipo).toUpperCase();

        if (tipoInformado !== "CC" && tipoInformado !== "CP") {
            throw new Error("O tipo deve ser Conta Corrente (CC) ou Conta Poupança (CP). Use a abreviação.");
        }

        if (this.tipo) {
            console.log("O bônus só existe na primeira abertura de conta.");
            console.log("Não é possível alterar o tipo da conta após ela ter sido criada.");
        }

        const valor = this.tipo ? 0 : tipoInformado === "CC" ? 50 : 150;
        this.#tipo = this.tipo ?? tipoInformado;
        this.#status = true;
        this.#numConta = this.numConta ?? Math.floor(Math.random() * 9000 + 1000);

        if (valor > 0) {
            this.depositar(valor);
        }
    }

    fecharConta(): void {
        if (!this.status) {
            console.log("Sua conta já está fechada.");
            return;
        }

        if (this.saldo > 0) {
            throw new Error("A conta ainda possui saldo disponível para resgate.");
        }

        if (this.saldo < 0) {
            throw new Error("A conta está em débito com o banco.");
        }

        this.#status = false;
    }

    depositar(valor: number): void {
        if (!this.status) {
            console.log("Sua conta está desativada.");
            return;
        }

        valor = Number(valor);

        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error("Informe um valor numérico maior que zero.");
        }

        this.#saldo += valor;
    }

    sacar(valor: number): void {
        if (!this.status) {
            console.log("Sua conta está desativada.");
            return;
        }

        valor = Number(valor);

        if (valor > this.saldo) {
            throw new Error("O valor pode ter excedido seu saldo.");
        }

        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error("Informe um valor numérico maior que zero.");
        }

        this.#saldo -= valor;
    }

    pagarMensal(): void {
        if (!this.status) {
            console.log("Sua conta está desativada.");
            return;
        }

        const mensalidade = this.tipo === "CC" ? 12 : 20;
        this.#saldo -= mensalidade;
    }
}
