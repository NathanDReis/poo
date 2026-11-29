// Representação visual do ControleRemoto da aula 06: uma TV que obedece ao controle.
// Desligada, a tela fica escura. Ligada, mostra play/pause, a barra de volume e o mudo.
// Lê os atributos (ou getters) `ligado`, `tocando` e `volume`.

import type { View } from "../playground.ts";

interface ControleVisivel {
    ligado?: boolean;
    tocando?: boolean;
    volume?: number;
}

const SEGMENTOS = 10;

export const controleRemotoView: View<ControleVisivel> = {
    criar() {
        const el = document.createElement("div");
        el.className = "tv";
        el.innerHTML = `
            <div class="tv-moldura">
                <div class="tv-tela" role="img">
                    <span class="tv-icone"></span>
                    <span class="tv-mudo">Mudo</span>
                    <div class="tv-volume">
                        ${"<span></span>".repeat(SEGMENTOS)}
                    </div>
                </div>
                <span class="tv-led"></span>
            </div>
            <span class="tv-pe"></span>
            <div class="tv-tags"></div>
        `;
        return el;
    },

    atualizar(el, controle) {
        const ligado = Boolean(controle.ligado);
        const tocando = Boolean(controle.tocando);
        const volume = Math.max(0, Math.min(100, Number(controle.volume) || 0));
        const cheios = Math.round((volume / 100) * SEGMENTOS);

        el.classList.toggle("ligada", ligado);
        el.classList.toggle("tocando", tocando);
        el.classList.toggle("muda", volume === 0);

        const icone = el.querySelector(".tv-icone")!;
        const simbolo = tocando ? "▶" : "❚❚";
        if (icone.textContent !== simbolo) icone.textContent = simbolo;

        el.querySelectorAll(".tv-volume span").forEach((seg, i) => seg.classList.toggle("cheio", i < cheios));

        el.querySelector(".tv-tela")!.setAttribute(
            "aria-label",
            ligado ? `TV ligada, ${tocando ? "tocando" : "pausada"}, volume ${volume}` : "TV desligada",
        );

        // Mostra a barra de volume por um instante quando ele muda.
        const anterior = el.dataset.volume === undefined ? volume : Number(el.dataset.volume);
        if (volume !== anterior) {
            el.classList.remove("mexeu");
            void el.offsetWidth;
            el.classList.add("mexeu");
        }
        el.dataset.volume = String(volume);

        const tags = [ligado ? "ligado" : "desligado", tocando ? "tocando" : "parado", `volume ${volume}`];
        const tagsEl = el.querySelector<HTMLElement>(".tv-tags")!;
        if (tagsEl.dataset.tags !== tags.join("|")) {
            tagsEl.dataset.tags = tags.join("|");
            tagsEl.replaceChildren(...tags.map((tag) => Object.assign(document.createElement("span"), { textContent: tag })));
        }
    },
};
