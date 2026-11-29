// Representação visual de uma conta bancária.
// Lê o atributo (ou getter) `saldo`.

import type { View } from "../playground.ts";

interface ContaComSaldo {
    saldo?: number;
}

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const contaBancariaView: View<ContaComSaldo> = {
    criar() {
        const el = document.createElement("div");
        el.className = "conta";
        el.innerHTML = `
            <span class="conta-chip"></span>
            <span class="conta-rotulo">Saldo</span>
            <strong class="conta-saldo"></strong>
        `;
        return el;
    },

    atualizar(el, conta) {
        const saldo = Number(conta.saldo) || 0;
        const anterior = el.dataset.saldo === undefined ? saldo : Number(el.dataset.saldo);

        const texto = el.querySelector(".conta-saldo")!;
        if (texto.textContent !== moeda.format(saldo)) texto.textContent = moeda.format(saldo);

        if (saldo !== anterior) {
            el.classList.remove("subiu", "desceu");
            void el.offsetWidth;
            el.classList.add(saldo > anterior ? "subiu" : "desceu");
        }
        el.dataset.saldo = String(saldo);
    },
};
