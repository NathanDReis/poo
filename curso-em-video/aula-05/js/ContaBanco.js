export class ContaBanco {
    #numConta;
    #tipo;
    #dono;
    #saldo;
    #status;

    constructor(dono) {
        this.#saldo = 0;
        this.#status = false;
        this.dono = dono;
    }

    get numConta() {
        return this.#numConta;
    }

    get tipo() {
        return this.#tipo;
    }

    get dono() {
        return this.#dono;
    }

    set dono(dono) {
        this.#dono = dono;
    }

    get saldo() {
        return this.#saldo;
    }

    get status() {
        return this.#status;
    }

    abrirConta(tipo) {
        if (this.status) {
            console.log("Sua conta já está aberta");
            return;
        }

        tipo = String(tipo).toUpperCase();

        if (!["CC","CP"].includes(tipo)) {
            throw new Error("O tipo deve ser Conta Corrente (CC) ou Conta Poupança (CP). Use a abreviação.");
        }

        if (this.tipo) {
            console.log("O bônus só existe na primeira abertura de conta.");
            console.log("Não é possível alterar o tipo da conta após ela ter sido criada.");
        }

        const valor = this.tipo ? 0 : tipo === "CC" ? 50 : 150;
        this.#tipo = this.tipo ?? tipo;
        this.#status = true;
        this.#numConta = this.numConta ?? Math.floor((Math.random() * 9000) + 1000);

        if (valor > 0) {
            this.depositar(valor);
        }
    }

    fecharConta() {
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

    depositar(valor) {
        if (!this.status) {
            console.log("Sua conta está desativada.");
            return;
        }

        valor = +valor;

        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error("Informe um valor numérico maior que zero.");
        }

        this.#saldo += valor;
    }

    sacar(valor) {
        if (!this.status) {
            console.log("Sua conta está desativada.");
            return;
        }

        valor = +valor;

        if (valor > this.saldo) {
            throw new Error("O valor pode ter excedido seu saldo.");
        }

        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error("Informe um valor numérico maior que zero.");
        }

        this.#saldo -= valor;
    }

    pagarMensal() {
        if (!this.status) {
            console.log("Sua conta está desativada.");
            return;
        }

        const mensalidade = this.tipo === "CC" ? 12 : 20;
        this.#saldo -= mensalidade;
    }
}