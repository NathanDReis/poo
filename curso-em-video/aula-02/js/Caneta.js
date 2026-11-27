export class Caneta {
    modelo = "Caneta";
    cor = "azul";
    ponta = 0.5;
    carga = 100;
    tampada = false;

    rabiscar() {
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

    tampar() {
        this.tampada = true;
    }

    destampar() {
        this.tampada = false;
    }

    recarregar() {
        this.carga = 100;
    }
}
