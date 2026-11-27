// Representação visual da ContaBanco da aula 05: um cartão com tipo, número,
// dono, saldo e status. Conta fechada fica apagada; saldo negativo fica vermelho.
// Lê os getters `tipo`, `dono`, `saldo`, `status` e o atributo público `numConta`.

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const TIPOS = { CC: "Conta corrente", CP: "Conta poupança" };

function trocarTexto(el, texto) {
    if (el.textContent !== texto) el.textContent = texto;
}

export const contaBancoView = {
    criar() {
        const el = document.createElement("div");
        el.className = "conta conta-banco";
        el.innerHTML = `
            <span class="conta-chip"></span>
            <span class="conta-status"></span>
            <span class="conta-tipo"></span>
            <span class="conta-numero"></span>
            <span class="conta-rotulo">Saldo</span>
            <strong class="conta-saldo"></strong>
            <span class="conta-dono"></span>
        `;
        return el;
    },

    atualizar(el, conta) {
        const saldo = Number(conta.saldo) || 0;
        const anterior = el.dataset.saldo === undefined ? saldo : Number(el.dataset.saldo);

        trocarTexto(el.querySelector(".conta-status"), conta.status ? "Aberta" : "Fechada");
        trocarTexto(el.querySelector(".conta-tipo"), TIPOS[conta.tipo] ?? "Sem tipo");
        trocarTexto(el.querySelector(".conta-numero"), conta.numConta == null ? "Nº ----" : `Nº ${conta.numConta}`);
        trocarTexto(el.querySelector(".conta-saldo"), moeda.format(saldo));
        trocarTexto(el.querySelector(".conta-dono"), conta.dono ?? "Sem dono");

        el.classList.toggle("fechada", !conta.status);
        el.classList.toggle("negativo", saldo < 0);

        if (saldo !== anterior) {
            el.classList.remove("subiu", "desceu");
            void el.offsetWidth;
            el.classList.add(saldo > anterior ? "subiu" : "desceu");
        }
        el.dataset.saldo = saldo;
    },
};
