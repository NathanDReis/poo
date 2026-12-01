import { Pessoa } from "./Pessoa.ts";
import { Publicacao } from "./Publicacao.interface.ts";

export class Livro implements Publicacao {
    private titulo: string;
    private autor: string;
    private totalPaginas: number;
    private paginaAtual: number;
    private aberto: boolean;
    private leitor: Pessoa;
    private folheando: boolean;
    private direcaoParaFinal: boolean;
    private intervalo: ReturnType<typeof setInterval> | null;

    constructor(tt: string, at: string, tPag: number, lt: Pessoa) {
        this.titulo = tt;
        this.autor = at;
        this.totalPaginas = tPag;
        this.paginaAtual = 0;
        this.aberto = false;
        this.leitor = lt;
        this.folheando = false;
        this.direcaoParaFinal = true;
        this.intervalo = null;
    }

    public get getTitulo(): string {
        return this.titulo;
    }
    public get getAutor(): string {
        return this.autor;
    }
    public get getTotalPaginas(): number {
        return this.totalPaginas;
    }
    public get getPaginaAtual(): number {
        return this.paginaAtual;
    }
    public get getAberto(): boolean {
        return this.aberto;
    }
    public get getLeitor(): Pessoa {
        return this.leitor;
    }

    public abrir(): void {
        this.aberto = true;

        if (this.paginaAtual === 0) {
            this.paginaAtual = 1;
        }
    }
    public fechar(): void {
        this.aberto = false;
        this.pararDeFolhear();
    }
    public folhear(): void {
        if (!this.aberto) {
            throw new Error("O livro está fechado no momento.");
        }

        // Já está folheando: este clique serve para parar.
        if (this.folheando) {
            this.pararDeFolhear();
            return;
        }

        this.folheando = true;
        this.intervalo = setInterval(() => {
            if (this.direcaoParaFinal) {
                this.avancarPagina();
            }
            else {
                this.voltarPagina();
            }
        }, 250);
    }
    private pararDeFolhear(): void {
        this.folheando = false;
        if (!this.intervalo) {
            return;
        }

        clearInterval(this.intervalo);
        this.intervalo = null;
    }
    public avancarPagina(): void {
        if (!this.aberto) {
            throw new Error("O livro está fechado no momento.");
        }

        this.paginaAtual = Math.min(this.totalPaginas, this.paginaAtual + 2);

        if (this.paginaAtual !== this.totalPaginas) {
            return;
        }

        // Sempre que chegar na última página a direção muda
        this.direcaoParaFinal = false;

        // Para manter a contagem da página atual sempre em números ímpares.
        // Isto é apenas estética, para simetria visual dos livros na página html.
        if (this.totalPaginas % 2 === 0) {
            this.paginaAtual -= 1;
        }
    }
    public voltarPagina(): void {
        if (!this.aberto) {
            throw new Error("O livro está fechado no momento.");
        }

        this.paginaAtual = Math.max(1, this.paginaAtual - 2);

        if (this.paginaAtual !== 1) {
            return;
        }

        // Sempre que chegar na primeira página a direção muda.
        this.direcaoParaFinal = true;

        // Só fecha o livro se não estiver folheando.
        if (!this.folheando) {
            this.fechar();
        }
    }
}