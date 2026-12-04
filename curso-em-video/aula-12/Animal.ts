export abstract class Animal {
    protected peso: number;
    protected idade: number;
    protected membros: number;
    
    constructor(peso: number, idade: number, membros: number) {
        this.peso = peso;
        this.idade = idade;
        this.membros = membros;
    }

    public abstract locomover(): void;

    public abstract alimentar(): void;

    public abstract emitirSom(): void;
}
