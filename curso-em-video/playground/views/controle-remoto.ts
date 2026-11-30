// Representação visual do ControleRemoto da aula 06: uma TV que obedece ao controle.
// Desligada, a tela fica escura. Ligada, mostra play/pause, a barra de volume e o mudo.
// Com o menu aberto, desenha por cima da imagem um painel com o status do controle.
// Lê os getters `ligado`, `tocando`, `volume`, `mudo` e `menuAberto`.
// Sem o getter `mudo`, considera mudo quando o volume é zero.

import type { View } from "../playground.ts";

interface ControleVisivel {
    ligado?: boolean;
    tocando?: boolean;
    volume?: number;
    mudo?: boolean;
    menuAberto?: boolean;
}

const SEGMENTOS = 10;

function trocarTexto(el: HTMLElement, seletor: string, texto: string): void {
    const alvo = el.querySelector(seletor)!;
    if (alvo.textContent !== texto) alvo.textContent = texto;
}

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
                    <dl class="tv-menu">
                        <dt>Ligado</dt><dd data-menu="ligado"></dd>
                        <dt>Tocando</dt><dd data-menu="tocando"></dd>
                        <dt>Mudo</dt><dd data-menu="mudo"></dd>
                        <dt>Volume</dt><dd data-menu="volume"></dd>
                    </dl>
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
        const mudo = controle.mudo === undefined ? volume === 0 : Boolean(controle.mudo);
        const menu = Boolean(controle.menuAberto);
        const cheios = mudo ? 0 : Math.round((volume / 100) * SEGMENTOS);

        el.classList.toggle("ligada", ligado);
        el.classList.toggle("tocando", tocando);
        el.classList.toggle("muda", mudo);
        el.classList.toggle("menu-aberto", menu);

        trocarTexto(el, ".tv-icone", tocando ? "▶" : "❚❚");
        el.querySelectorAll(".tv-volume span").forEach((seg, i) => seg.classList.toggle("cheio", i < cheios));

        // Menu na tela: o mesmo status que o abrirMenu() do vídeo imprimia.
        trocarTexto(el, '[data-menu="ligado"]', ligado ? "SIM" : "NÃO");
        trocarTexto(el, '[data-menu="tocando"]', tocando ? "SIM" : "NÃO");
        trocarTexto(el, '[data-menu="mudo"]', mudo ? "SIM" : "NÃO");
        trocarTexto(el, '[data-menu="volume"]', `${"|".repeat(Math.floor(volume / 10))} ${volume}`);

        el.querySelector(".tv-tela")!.setAttribute(
            "aria-label",
            ligado
                ? `TV ligada, ${tocando ? "tocando" : "pausada"}, volume ${volume}${mudo ? ", mudo" : ""}${menu ? ", menu aberto" : ""}`
                : "TV desligada",
        );

        // Mostra a barra de volume por um instante quando ele muda.
        const anterior = el.dataset.volume === undefined ? volume : Number(el.dataset.volume);
        if (volume !== anterior) {
            el.classList.remove("mexeu");
            void el.offsetWidth;
            el.classList.add("mexeu");
        }
        el.dataset.volume = String(volume);

        const tags = [
            ligado ? "ligado" : "desligado",
            tocando ? "tocando" : "parado",
            mudo ? "mudo" : `volume ${volume}`,
            menu ? "menu aberto" : "menu fechado",
        ];
        const tagsEl = el.querySelector<HTMLElement>(".tv-tags")!;
        if (tagsEl.dataset.tags !== tags.join("|")) {
            tagsEl.dataset.tags = tags.join("|");
            tagsEl.replaceChildren(...tags.map((tag) => Object.assign(document.createElement("span"), { textContent: tag })));
        }
    },
};
