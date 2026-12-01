# Aula 09 - Diagrama de classes

Exercício prático da aula: a classe `Livro` implementa a interface `Publicacao` e tem um leitor,
que é uma `Pessoa`.

- `Publicacao` só lista os serviços (`abrir`, `fechar`, `folhear`, `avancarPagina` e `voltarPagina`).
  Como eles funcionam fica a cargo do `Livro`, que é a implementação.
- O `Livro` "tem um" leitor, mas não cria a pessoa: recebe uma `Pessoa` que já existe pelo construtor.
  Se o livro deixar de existir, a pessoa continua existindo, e por isso a relação é uma agregação.
  Uma mesma pessoa pode ser leitora de vários livros.
- Todos os atributos são privados e lidos por getters públicos. O `pararDeFolhear` é privado: só o
  `folhear` e o `fechar` usam.
- No código, `intervalo` tem o tipo `ReturnType<typeof setInterval> | null`. No navegador, o
  `setInterval` devolve um `number`, e é esse o tipo que aparece no diagrama.

```mermaid
classDiagram
    class Publicacao {
        <<interface>>
        +abrir() void
        +fechar() void
        +folhear() void
        +avancarPagina() void
        +voltarPagina() void
    }

    class Livro {
        -titulo: string
        -autor: string
        -totalPaginas: number
        -paginaAtual: number
        -aberto: boolean
        -leitor: Pessoa
        -folheando: boolean
        -direcaoParaFinal: boolean
        -intervalo: number | null
        +constructor(tt: string, at: string, tPag: number, lt: Pessoa)
        +get getTitulo() string
        +get getAutor() string
        +get getTotalPaginas() number
        +get getPaginaAtual() number
        +get getAberto() boolean
        +get getLeitor() Pessoa
        +abrir() void
        +fechar() void
        +folhear() void
        -pararDeFolhear() void
        +avancarPagina() void
        +voltarPagina() void
    }

    class Pessoa {
        -nome: string
        -idade: number
        -sexo: sexos
        +constructor(nome: string, idade: number, sexo: sexos)
        +get getNome() string
        +get getIdade() number
        +get getSexo() sexos
        +fazerAniversario() void
    }

    class sexos {
        <<enumeration>>
        M
        F
    }

    Publicacao <|.. Livro : implementa
    Livro "0..*" o-- "1" Pessoa : leitor
    Pessoa ..> sexos : usa
```
