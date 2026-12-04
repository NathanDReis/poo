# Aula 12 - Diagrama de classes

Exemplo da aula: uma hierarquia de animais com `Animal` (abstrata) no topo, quatro classes
(`Mamifero`, `Reptil`, `Peixe` e `Ave`) e quatro especializações (`Canguru`, `Cachorro`,
`Tartaruga` e `Galinha`).

- `Animal` é abstrata e declara `locomover()`, `alimentar()` e `emitirSom()` como métodos
  abstratos: não têm corpo, e cada subclasse concreta é obrigada a implementá-los. No diagrama,
  aparecem em itálico (`*`).
- Os atributos do `Animal` são `protected` (`#` no diagrama): as subclasses enxergam, quem está
  de fora não. As cores (`corPelo`, `corEscama`, `corPena`) são `private` (`-`) em cada subclasse.
- `Mamifero`, `Reptil`, `Peixe` e `Ave` implementam os três métodos, cada uma do seu jeito. É a
  **sobreposição**: a mesma assinatura (nenhum parâmetro, retorno `void`), comportamentos
  diferentes.
- `Peixe` acrescenta `soltarBolha()` e `Ave` acrescenta `fazerNinho()`. O peixe nasce com 0
  membros e a ave com 2.
- `Canguru` sobrepõe o `locomover()` do `Mamifero` (salta em vez de correr) e acrescenta
  `usarBolsa()`.
- `Cachorro` sobrepõe o `emitirSom()` do `Mamifero` (late) e acrescenta `enterrarOsso()` e
  `abanarRabo()`.
- `Tartaruga` sobrepõe o `locomover()` do `Reptil` (anda devagar em vez de rastejar).
- `Galinha` sobrepõe os três métodos da `Ave` (anda, come milho e cacareja) e acrescenta
  `ciscar()`. O `fazerNinho()` continua vindo da `Ave`.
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

    class Reptil {
        -corEscama: string
        +constructor(peso: number, idade: number, membros: number, corEscama: string)
        +locomover() void
        +alimentar() void
        +emitirSom() void
    }

    class Peixe {
        -corEscama: string
        +constructor(peso: number, idade: number, corEscama: string)
        +locomover() void
        +alimentar() void
        +emitirSom() void
        +soltarBolha() void
    }

    class Ave {
        -corPena: string
        +constructor(peso: number, idade: number, corPena: string)
        +locomover() void
        +alimentar() void
        +emitirSom() void
        +fazerNinho() void
    }

    class Canguru {
        +constructor(peso: number, idade: number, corPelo: string)
        +usarBolsa() void
        +locomover() void
    }

    class Cachorro {
        +constructor(peso: number, idade: number, corPelo: string)
        +enterrarOsso() void
        +abanarRabo() void
        +emitirSom() void
    }

    class Tartaruga {
        +constructor(peso: number, idade: number, corEscama: string)
        +locomover() void
    }

    class Galinha {
        +constructor(peso: number, idade: number, corPena: string)
        +locomover() void
        +alimentar() void
        +emitirSom() void
        +ciscar() void
    }

    Animal <|-- Mamifero : é um
    Animal <|-- Reptil : é um
    Animal <|-- Peixe : é um
    Animal <|-- Ave : é um
    Mamifero <|-- Canguru : é um
    Mamifero <|-- Cachorro : é um
    Reptil <|-- Tartaruga : é um
    Ave <|-- Galinha : é um
```
