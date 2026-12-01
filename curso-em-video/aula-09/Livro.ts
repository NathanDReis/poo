import { Pessoa } from "./Pessoa.ts";
import { Publicacao } from "./Publicacao.interface.ts";

export class Livro implements Publicacao {
    private titulo: string;
    private autor: string;
    private totalPaginas: number;
    private paginaAtual: number;
    private aberto: boolean;
    private leitor: Pessoa;

    constructor(tt: string, at: string, tPag: number, lt: Pessoa) {
        this.titulo = tt;
        this.autor = at;
        this.totalPaginas = tPag;
        this.paginaAtual = 0;
        this.aberto = false;
        this.leitor = lt;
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
    }
    public folhear(): void {
        throw new Error("Method not implemented.");
    }
    public avancarPagina(): void {
        if (!this.aberto) {
            throw new Error("O livro está fechado no momento.");
        }

        this.paginaAtual = Math.min(this.totalPaginas, this.paginaAtual + 2);
    }
    public voltarPagina(): void {
        if (!this.aberto) {
            throw new Error("O livro está fechado no momento.");
        }
        
        this.paginaAtual = Math.max(0, this.paginaAtual - 2);

        if (this.paginaAtual === 0) {
            this.fechar();
        }
    }
}