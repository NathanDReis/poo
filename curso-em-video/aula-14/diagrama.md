# Aula 14 - Diagrama de classes

Primeira parte do projeto final: o `Video` e o `Gafanhoto`. Nesta aula os dois ainda não se
conhecem. A ligação entre eles, a `Visualizacao`, chega na [aula 15](../aula-15/).

- `Video` implementa a interface `AcoesVideo` (seta tracejada com triângulo vazio): é obrigado a
  ter `play()`, `pause()` e `like()`.
- Todos os atributos do `Video` são privados (`-`) e lidos por getters. A avaliação não é
  guardada: o vídeo guarda a soma e a quantidade de notas, e o getter `avaliacao` devolve a média
  (0 enquanto não houver notas).
- `Pessoa` é abstrata: não gera objetos (`new Pessoa(...)` dá erro). Os atributos e o
  `ganharExp()` são `protected` (`#`): o `Gafanhoto` enxerga, quem está de fora não.
- `Gafanhoto` herda da `Pessoa` (seta cheia com triângulo vazio, "é um") e acrescenta o login e o
  total de vídeos assistidos. O `viuMaisUm()` lança um erro para quem não está logado.
- `sexo` é um tipo do TypeScript (`"M" | "F"`), não uma classe. No diagrama ele aparece como
  enumeração, porque só aceita esses dois valores.

```mermaid
classDiagram
    class AcoesVideo {
        <<interface>>
        +play() void
        +pause() void
        +like() void
    }

    class Video {
        -_titulo: string
        -_somaNotas: number
        -_totalNotas: number
        -_views: number
        -_curtidas: number
        -_reproduzindo: boolean
        +constructor(titulo: string)
        +get titulo() string
        +get avaliacao() number
        +get views() number
        +get curtidas() number
        +get reproduzindo() boolean
        +play() void
        +pause() void
        +like() void
        +novaView() void
        +receberNota(nota: number) void
    }

    class Pessoa {
        <<abstract>>
        #nome: string
        #idade: number
        #sexo: sexo
        #experiencia: number
        +constructor(nome: string, idade: number, sexo: sexo)
        #ganharExp() void
    }

    class Gafanhoto {
        -_login: boolean
        -_totAssistido: number
        +constructor(nome: string, idade: number, sexo: sexo)
        +get login() boolean
        +set login(login: boolean)
        +get totAssistido() number
        +viuMaisUm() void
    }

    class sexo {
        <<enumeration>>
        M
        F
    }

    AcoesVideo <|.. Video : implementa
    Pessoa <|-- Gafanhoto : é um
    Pessoa ..> sexo : usa
```
