type TipoConta = "CC" | "CP";

export class ContaBanco {
    public numConta?: number;
    protected _tipo?: TipoConta;
    private _dono?: string;
    private _saldo: number;
    private _status: boolean;

    constructor(dono?: string) {
        this._saldo = 0;
        this._status = false;
        this.dono = dono;
    }

    public get tipo(): TipoConta | undefined {
        return this._tipo;
    }

    public get dono(): string | undefined {
        return this._dono;
    }

    public set dono(dono: string | undefined) {
        this._dono = dono;
    }

    public get saldo(): number {
        return this._saldo;
    }

    public get status(): boolean {
        return this._status;
    }

    public abrirConta(tipo: TipoConta): void {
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
        this._tipo = this.tipo ?? tipoInformado;
        this._status = true;
        this.numConta = this.numConta ?? Math.floor(Math.random() * 9000 + 1000);

        if (valor > 0) {
            this.depositar(valor);
        }
    }

    public fecharConta(): void {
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

        this._status = false;
    }

    public depositar(valor: number): void {
        if (!this.status) {
            console.log("Sua conta está desativada.");
            return;
        }

        valor = Number(valor);

        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error("Informe um valor numérico maior que zero.");
        }

        this._saldo += valor;
    }

    public sacar(valor: number): void {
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

        this._saldo -= valor;
    }

    public pagarMensal(): void {
        if (!this.status) {
            console.log("Sua conta está desativada.");
            return;
        }

        const mensalidade = this.tipo === "CC" ? 12 : 20;
        this._saldo -= mensalidade;
    }
}
