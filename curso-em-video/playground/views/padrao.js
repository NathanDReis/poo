// Representação padrão, usada quando a classe não tem uma view própria.
// Mostra um card com os atributos públicos e os getters do objeto.
// Campos privados (#campo) só aparecem se houver um getter para eles.

import { escapar, propriedades, formatar } from "../playground.js";

export const padraoView = {
    criar() {
        const el = document.createElement("dl");
        el.className = "padrao";
        return el;
    },

    atualizar(el, objeto) {
        const linhas = propriedades(objeto);

        const html = linhas.length
            ? linhas
                  .map(([chave, valor]) => `<dt>${escapar(chave)}</dt><dd>${formatar(valor, 1)}</dd>`)
                  .join("")
            : `<dd class="padrao-vazio">Nenhum atributo público.</dd>`;

        // Só mexe no DOM quando algo mudou, para não piscar a cada atualização.
        if (el.dataset.html !== html) {
            el.dataset.html = html;
            el.innerHTML = html;
        }
    },
};
