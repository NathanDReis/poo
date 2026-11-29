export class Caneta {
    public modelo: string = "Caneta";
    public cor: string = "azul";
    public ponta: number = 0.5;
    public carga: number = 100;
    public tampada: boolean = false;

    public rabiscar(): void {
        if (this.tampada) {
            console.error("ERRO! Não posso rabiscar com a caneta tampada.");
            return;
        }

        if (this.carga <= 0) {
            console.error("ERRO! A carga acabou.");
            return;
        }

        this.carga = Math.max(0, this.carga - this.ponta * 10);
        console.log("Estou rabiscando...");
    }

    public tampar(): void {
        this.tampada = true;
    }

    public destampar(): void {
        this.tampada = false;
    }

    public recarregar(): void {
        this.carga = 100;
    }
}
