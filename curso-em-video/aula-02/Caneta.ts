export class Caneta {
    public modelo: string = "Caneta";
    public cor: string = "azul";
    public ponta: number = 0.5;
    public carga: number = 100;
    public tampada: boolean = false;

    public rabiscar(): void {
        if (this.tampada) {
            throw new Error("ERRO! Não posso rabiscar com a caneta tampada.");
        }

        if (this.carga <= 0) {
            throw new Error("ERRO! A carga acabou.");
        }

        this.carga = Math.max(0, this.carga - this.ponta * 10);
        console.log("Estou rabiscando...");
    }

    public tampar(): void {
        this.tampada = true;
        console.log("Tampada.");
    }
    
    public destampar(): void {
        this.tampada = false;
        console.log("Destampada.");
    }
    
    public recarregar(): void {
        this.carga = 100;
        console.log("Recarregada.");
    }
}
