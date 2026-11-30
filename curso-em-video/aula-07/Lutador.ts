type categorias = "Inválido" | "Leve" | "Médio" | "Pesado";

export class Lutador {
    private nome: string;
    private nacionalidade: string;
    private idade: number;
    private altura: number;
    private peso!: number;
    private categoria!: categorias;
    private vitorias: number;
    private derrotas: number;
    private empates: number;

    public constructor(
        nome: string, 
        nacionalidade: string, 
        idade: number, 
        altura: number, 
        peso: number, 
        vitorias: number, 
        derrotas: number, 
        empates: number
    ) {
        this.nome = nome;
        this.nacionalidade = nacionalidade;
        this.idade = idade;
        this.altura = altura;
        this.setPeso = peso;
        this.vitorias = vitorias;
        this.derrotas = derrotas;
        this.empates = empates;
    }

    // Getters | Setters
    public get getNome(): string {
        return this.nome;
    }
    public get getNacionalidade(): string {
        return this.nacionalidade;
    }
    public get getIdade(): number {
        return this.idade;
    }
    public get getAltura(): number {
        return this.altura;
    }
    public get getPeso(): number {
        return this.peso;
    }
    private set setPeso(valor: number) {
        this.peso = valor;
        this.setCategoria();
    }
    public get getCategoria(): categorias {
        return this.categoria;
    }
    private setCategoria() {
        if (this.peso < 52.2) {
            this.categoria = "Inválido";
        }
        else if (this.peso <= 70.3) {
            this.categoria = "Leve";
        } 
        else if (this.peso <= 83.9) {
            this.categoria = "Médio";
        }
        else if (this.peso <= 120.2) {
            this.categoria = "Pesado";
        }
        else {
            this.categoria = "Inválido";
        }
    }
    public get getVitorias(): number {
        return this.vitorias;
    }
    private set setVitorias(valor: number) {
        this.vitorias = valor;
    }
    public get getDerrotas(): number {
        return this.derrotas;
    }
    private set setDerrotas(valor: number) {
        this.derrotas = valor;
    }
    public get getEmpates(): number {
        return this.empates;
    }
    private set setEmpates(valor: number) {
        this.empates = valor;
    }

    // Métodos Públicos | Interface
    public apresentar() {
        console.log(`Apresento a vocês... ${this.getNome}!!!`);
        console.log(`${this.getIdade} anos, representando: ${this.getNacionalidade}.`);
        console.log(
            `Compete na categoria ${this.getCategoria} com ` +
            `${this.getPeso.toLocaleString("pt-BR")} kg e ${this.getAltura.toLocaleString("pt-BR", { minimumFractionDigits: 2 })} m.`
        );
        
        const msgDescritiva = `VITÓRIAS: ${this.getVitorias} | DERROTAS: ${this.getDerrotas} | EMPATES: ${this.getEmpates}`;
        const linhaDescritiva = '-'.repeat(msgDescritiva.length);
        console.log(linhaDescritiva);
        console.log(msgDescritiva);
        console.log(linhaDescritiva);
    }

    public ganharLuta() {
        this.setVitorias = this.getVitorias + 1;
    }

    public perderLuta() {
        this.setDerrotas = this.getDerrotas + 1;
    }

    public empatarLuta() {
        this.setEmpates = this.getEmpates + 1;
    }
}