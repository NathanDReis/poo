# Aula 13 - Diagrama de classes

Exemplo da aula: o `Mamifero` da [aula 12](../aula-12/) ganha o `Lobo`, e o `Cachorro` passa a
herdar do `Lobo`. A aula mostra os dois tipos de polimorfismo do curso.

- **Sobreposição** (*overriding*): `Mamifero`, `Lobo` e `Cachorro` têm o mesmo `emitirSom()`, com
  a mesma assinatura (nenhum parâmetro, retorno `void`). Cada classe troca o comportamento da
  superclasse: o mamífero faz um som genérico, o lobo uiva e o cachorro late. No código, cada
  uma usa `override`.
- **Sobrecarga** (*overloading*): o `Cachorro` tem quatro assinaturas de `reagir()`, com
  parâmetros diferentes: uma frase (`string`), um horário (`number, number`), se é o dono
  (`boolean`) e uma pessoa com idade e peso (`{ idade: number; peso: number }`).
- O TypeScript tem uma implementação só para todas as assinaturas, e ela descobre qual foi
  chamada pelo tipo do primeiro argumento. Idade e peso vão num objeto porque
  `reagir(idade: number, peso: number)` teria a mesma assinatura de
  `reagir(hora: number, min: number)`.
- `Animal` é abstrata e declara os três métodos abstratos (em itálico, `*`). Os atributos dela
  são `protected` (`#`) e o `corPelo` do `Mamifero` é `private` (`-`).
- O `Cachorro` desta aula não é o da aula 12: aquele herdava direto do `Mamifero` e tinha
  `enterrarOsso()` e `abanarRabo()`.
- A seta com triângulo vazio aponta da subclasse para a superclasse e se lê "é um".

```mermaid
classDiagram
    class Animal {
        <<abstract>>
        #peso: number
        #idade: number
        #membros: number
        +constructor(peso: number, idade: number, membros: number)
        +locomover()* void
        +alimentar()* void
        +emitirSom()* void
    }

    class Mamifero {
        -corPelo: string
        +constructor(peso: number, idade: number, membros: number, corPelo: string)
        +locomover() void
        +alimentar() void
        +emitirSom() void
    }

    class Lobo {
        +emitirSom() void
    }

    class Cachorro {
        +emitirSom() void
        +reagir(frase: string) void
        +reagir(hora: number, min: number) void
        +reagir(dono: boolean) void
        +reagir(pessoa: IdadePeso) void
    }

    class IdadePeso {
        <<interface>>
        +idade: number
        +peso: number
    }

    Animal <|-- Mamifero : é um
    Mamifero <|-- Lobo : é um
    Lobo <|-- Cachorro : é um
    Cachorro ..> IdadePeso : usa
```

`IdadePeso` não existe como tipo no código: é o formato `{ idade: number; peso: number }` que o
`reagir()` aceita. Ele aparece com nome no diagrama só para caber na notação.
