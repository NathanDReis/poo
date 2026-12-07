import { Livro } from "./Livro.ts";
import { Pessoa } from "./Pessoa.ts";
import { criarPlayground } from "../playground/playground.ts";
import { pessoaView } from "../playground/views/pessoa.ts";
import { livroView } from "../playground/views/livro.ts";

// Confere a letra escrita no campo "Sua resposta" de cada questão com o gabarito
// (atributo data-gabarito). Acerto fica verde e erro fica vermelho.
// A resposta certa fica dentro do <details class="gabarito"> e só aparece quando a pessoa pede.

// As questões do vídeo não têm campo para preencher, então ficam de fora.
const questoes = document.querySelectorAll<HTMLLIElement>(".questoes > li[data-gabarito]");

for (const questao of questoes) {
    const gabarito = questao.dataset.gabarito?.toLowerCase();
    // Só o campo fora do <details>, que é o da pessoa.
    const letra = questao.querySelector(":scope > .resposta .resposta-campo")?.textContent?.trim().toLowerCase();
    if (!letra) continue;

    for (const alternativa of questao.querySelectorAll<HTMLLIElement>(".alternativas li")) {
        if (alternativa.textContent?.trim().toLowerCase().startsWith(`${letra})`)) {
            alternativa.classList.add(letra === gabarito ? "marcada" : "errada");
        }
    }
}

// A aula trouxe exercícios práticos também para praticar.
// O exemplo usado foi de pessoas lendo livros.
const pessoas: Pessoa[] = [];
const livros: Livro[] = [];

pessoas.push(new Pessoa("Marina", 24, "F"));
pessoas.push(new Pessoa("Rafael", 31, "M"));

livros.push(new Livro("O Jardim de Vidro", "Helena Prado", 248, pessoas[0]));
livros.push(new Livro("Ventos do Cerrado", "Otávio Lins", 312, pessoas[1]));
livros.push(new Livro("A Última Estação", "Clara Menezes", 180, pessoas[0]));

// Variáveis de um módulo não ficam visíveis no console.
// Expor em `window` permite usar `pessoas` e `livros` no playground e mostra os objetos no palco.
Object.assign(window, { pessoas, livros });

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [
        { classe: Pessoa, view: pessoaView },
        { classe: Livro, view: livroView },
    ],
    fontes: ["./Pessoa.ts", "./Livro.ts", "./Publicacao.interface.ts"],
    exemplos: [
        "livros[0].abrir()",
        "livros[0].avancarPagina()",
        "livros[0].voltarPagina()",
        "pessoas[1].fazerAniversario()",
        'const p3 = new Pessoa("Joana", 19, "F")',
        'livros.push(new Livro("Mapa das Marés", "Lia Moura", 220, p3))',
    ],
});
