// Representação visual da ContaBanco da aula 05: um cartão com tipo, número,
// dono, saldo e status. Conta fechada fica apagada; saldo negativo fica vermelho.
// Lê os getters `tipo`, `dono`, `saldo`, `status` e o atributo público `numConta`.

import type { View } from "../playground.ts";

interface ContaVisivel {
    numConta?: number;
    tipo?: string;
    dono?: string;
    saldo?: number;
    status?: boolean;
}

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const TIPOS: Record<string, string> = { CC: "Conta corrente", CP: "Conta poupança" };

function trocarTexto(el: HTMLElement, seletor: string, texto: string): void {
    const alvo = el.querySelector(seletor)!;
    if (alvo.textContent !== texto) alvo.textContent = texto;
}

export const contaBancoView: View<ContaVisivel> = {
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

        trocarTexto(el, ".conta-status", conta.status ? "Aberta" : "Fechada");
        trocarTexto(el, ".conta-tipo", TIPOS[conta.tipo ?? ""] ?? "Sem tipo");
        trocarTexto(el, ".conta-numero", conta.numConta == null ? "Nº ----" : `Nº ${conta.numConta}`);
        trocarTexto(el, ".conta-saldo", moeda.format(saldo));
        trocarTexto(el, ".conta-dono", conta.dono ?? "Sem dono");

        el.classList.toggle("fechada", !conta.status);
        el.classList.toggle("negativo", saldo < 0);

        if (saldo !== anterior) {
            el.classList.remove("subiu", "desceu");
            void el.offsetWidth;
            el.classList.add(saldo > anterior ? "subiu" : "desceu");
        }
        el.dataset.saldo = String(saldo);
    },
};
