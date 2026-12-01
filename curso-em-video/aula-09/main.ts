// Confere a letra escrita no campo "Resposta" de cada questão com o gabarito
// (atributo data-gabarito). Acerto fica verde e erro fica vermelho.
// As questões do vídeo já vêm com a correta marcada no HTML, então ficam de fora.
const questoes = document.querySelectorAll<HTMLLIElement>(".questoes > li[data-gabarito]");

for (const questao of questoes) {
    const gabarito = questao.dataset.gabarito?.toLowerCase();
    const letra = questao.querySelector(".resposta-campo")?.textContent?.trim().toLowerCase();
    if (!letra) continue;

    for (const alternativa of questao.querySelectorAll<HTMLLIElement>(".alternativas li")) {
        if (alternativa.textContent?.trim().toLowerCase().startsWith(`${letra})`)) {
            alternativa.classList.add(letra === gabarito ? "marcada" : "errada");
        }
    }
}
