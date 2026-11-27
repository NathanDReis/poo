export class ContaBanco {
    #numConta;
    #tipo;
    #dono;
    #saldo;
    #status;

    constructor(dono) {
        this.#saldo = 0;
        this.#status = false;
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

        if (!["CC","CP"].includes(tipo.toUpperCase())) {
            throw new Error("O tipo deve ser Conta Corrente (CC) ou Conta Poupança (CP). Use a abreviação.");
        }

        const valor = this.tipo ? 0 : tipo === "CC" ? 50 : 150;
        this.#tipo = this.tipo ?? tipo;
        this.#status = true;
        this.depositar(valor);
        this.#numConta = Math.floor((Math.random() * 9999) + 1000);
    }

    fecharConta() {
        if (!this.status) {
            console.log("Sua conta já está fechada.");
            return;
        }

        if (this.saldo > 0) {
            throw new Error("A conta ainda possui saldo disponível para resgate.");
            return;
        } 

        if (this.saldo < 0) {
            throw new Error("A conta está em débito com o banco.");
            return;
        }

        this.#status = false;
    }

    depositar(valor) {
        if (!this.status || valor < 0) {
            throw new Error("Não foi possível depositar. Verifique sua conta. O valor pode estar abaixo de 0.");
        }

        this.#saldo += valor;
    }

    sacar(valor) {
        if (!this.status) {
            console.log("Sua conta está desativada.");
        }

        if (valor > this.saldo) {
            throw new Error("O valor pode ter excedido seu saldo.");
        }

        this.#saldo -= valor;
    }

    pagarMensal() {
        if (!this.status) {
            console.log("Sua conta está desativada, não é necessário pagar a mensalidade.");
            return;
        }

        const mensalidade = this.tipo === "CC" ? 12 : 20;
        this.#saldo -= mensalidade;
    }
}