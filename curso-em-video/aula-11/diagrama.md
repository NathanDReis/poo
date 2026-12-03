# Aula 11 - Diagrama de classes

Exemplo da aula: um sistema escolar com `Pessoa` (abstrata), `Visitante`, `Aluno` e `Bolsista`.

- `Pessoa` é a classe raiz e é abstrata: só existem visitantes, alunos e bolsistas, nunca uma
  "pessoa" pura. No diagrama, isso aparece como `<<abstract>>`.
- `Visitante` é herança de implementação (herança pobre): herda tudo e não acrescenta nada.
- `Aluno` é herança para diferença: acrescenta matrícula, curso e `pagarMensalidade()`.
- `Bolsista` especializa o `Aluno`: acrescenta o percentual da bolsa (de 1 a 100), se ela está
  ativa, `renovarBolsa()` e `cancelarBolsa()`, e sobrescreve o `pagarMensalidade()`.
- `Visitante` e `Bolsista` são classes folha. No modelo da aula, o `Bolsista` é final e o
  `fazerAniversario()` da `Pessoa` é um método final. O TypeScript não tem `final`, então isso é
  só uma convenção.
- Os atributos usam `#` no código (privados do JavaScript), por isso aparecem como privados (`-`).
  As subclasses chegam a eles pelos getters, como em `this.nome`.
- A seta com triângulo vazio aponta da subclasse para a superclasse e se lê "é um": um `Bolsista` é
  um `Aluno`, que é uma `Pessoa`.

```mermaid
classDiagram
    class Pessoa {
        <<abstract>>
        -nome: string
        -idade: number
        -sexo: sexos
        +constructor(nome: string, idade: number, sexo: sexos)
        +get nome() string
        +set nome(valor: string)
        +get idade() number
        +set idade(valor: number)
        +get sexo() sexos
        +set sexo(valor: sexos)
        +fazerAniversario() void
    }

    class Visitante

    class Aluno {
        -matricula: number
        -curso: string
        +constructor(nome: string, idade: number, sexo: sexos, matricula: number, curso: string)
        +get matricula() number
        +set matricula(valor: number)
        +get curso() string
        +set curso(valor: string)
        +pagarMensalidade() void
    }

    class Bolsista {
        -bolsaPercentual: number
        -bolsaAtiva: boolean
        +constructor(nome: string, idade: number, sexo: sexos, matricula: number, curso: string, percentual: number)
        +get bolsaPercentual() number
        +set bolsaPercentual(valor: number)
        +get bolsaAtiva() boolean
        +renovarBolsa() void
        +cancelarBolsa() void
        +pagarMensalidade() void
    }

    class sexos {
        <<enumeration>>
        M
        F
    }

    Pessoa <|-- Visitante : é um
    Pessoa <|-- Aluno : é um
    Aluno <|-- Bolsista : é um
    Pessoa ..> sexos : usa
```
