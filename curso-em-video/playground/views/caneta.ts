// Representação visual de uma caneta.
// Lê os atributos `modelo`, `cor`, `carga` (0 a 100), `ponta` e `tampada`.

import type { View } from "../playground.ts";

interface CanetaVisivel {
    modelo?: string;
    cor?: string;
    carga?: number;
    ponta?: number;
    tampada?: boolean;
}

const CORES: Record<string, string> = {
    azul: "#7fa8d9",
    vermelho: "#e58b8b",
    verde: "#8cc7a5",
    preto: "#4a4954",
    preta: "#4a4954",
    rosa: "#efa7c4",
    amarelo: "#f2d27a",
    amarela: "#f2d27a",
    roxo: "#a996dc",
    roxa: "#a996dc",
    laranja: "#f2b07f",
    cinza: "#a9a7b3",
    branco: "#f4f1ec",
    branca: "#f4f1ec",
    marrom: "#b8957a",
};

function resolverCor(cor: unknown): string {
    const chave = String(cor ?? "").trim().toLowerCase();
    if (CORES[chave]) return CORES[chave];
    if (chave && CSS.supports("color", chave)) return chave;
    return "#cfcdd6";
}

function encurtar(texto: unknown, limite = 20): string {
    const valor = String(texto ?? "");
    return valor.length > limite ? `${valor.slice(0, limite - 1)}…` : valor;
}

export const canetaView: View<CanetaVisivel> = {
    criar() {
        const el = document.createElement("div");
        el.className = "caneta";
        el.innerHTML = `
            <svg viewBox="0 0 380 90" role="img">
                <g class="caneta-corpo">
                    <rect class="caneta-fundo" x="16" y="27" width="24" height="26" rx="9" />
                    <rect class="caneta-tubo" x="34" y="22" width="216" height="36" rx="16" />
                    <text class="caneta-modelo" x="142" y="35" text-anchor="middle" dominant-baseline="middle"></text>
                    <rect class="caneta-trilho" x="56" y="44" width="172" height="5" rx="2.5" />
                    <rect class="caneta-carga" x="56" y="44" width="172" height="5" rx="2.5" />
                    <path class="caneta-cone" d="M248 27 L289 37 Q294 40 289 43 L248 53 Z" />
                    <circle class="caneta-ponta" cx="293" cy="40" r="3" />
                </g>
                <g class="caneta-tampa">
                    <rect x="232" y="18" width="70" height="44" rx="18" />
                    <rect class="caneta-clipe" x="242" y="12" width="50" height="6" rx="3" />
                </g>
                <path class="caneta-rabisco" pathLength="1"
                    d="M60 80 q 12 -10 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0" />
            </svg>
            <div class="caneta-tags"></div>
        `;
        return el;
    },

    atualizar(el, caneta) {
        const carga = Math.max(0, Math.min(100, Number(caneta.carga) || 0));

        el.style.setProperty("--cor", resolverCor(caneta.cor));
        el.classList.toggle("destampada", !caneta.tampada);
        const modelo = el.querySelector(".caneta-modelo")!;
        if (modelo.textContent !== encurtar(caneta.modelo)) modelo.textContent = encurtar(caneta.modelo);
        // A tinta some da esquerda para a direita: o que resta fica perto da ponta.
        const largura = (172 * carga) / 100;
        const tinta = el.querySelector<SVGRectElement>(".caneta-carga")!;
        tinta.style.x = `${56 + 172 - largura}px`;
        tinta.style.width = `${largura}px`;
        el.querySelector("svg")!.setAttribute(
            "aria-label",
            `Caneta ${caneta.modelo ?? ""} ${caneta.cor ?? ""}, ${caneta.tampada ? "tampada" : "destampada"}`,
        );

        // Quando a carga diminui, a caneta acabou de rabiscar.
        const anterior = Number(el.dataset.carga);
        if (carga < anterior) {
            el.classList.remove("rabiscando");
            void el.offsetWidth;
            el.classList.add("rabiscando");
        }
        el.dataset.carga = String(carga);

        const tags = [
            caneta.tampada ? "tampada" : "destampada",
            `carga ${carga}%`,
            `ponta ${caneta.ponta ?? "?"}`,
        ];
        const tagsEl = el.querySelector<HTMLElement>(".caneta-tags")!;
        if (tagsEl.dataset.tags !== tags.join("|")) {
            tagsEl.dataset.tags = tags.join("|");
            tagsEl.replaceChildren(...tags.map((tag) => Object.assign(document.createElement("span"), { textContent: tag })));
        }
    },
};
