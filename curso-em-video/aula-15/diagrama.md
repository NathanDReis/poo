# Aula 15 - Diagrama de classes

Projeto final do curso: o `Video` e o `Gafanhoto` da [aula 14](../aula-14/) ganham a
`Visualizacao`, que registra que um gafanhoto assistiu a um vídeo.

- **Agregação**: a `Visualizacao` "tem um" espectador (`Gafanhoto`) e "tem um" filme (`Video`),
  mas não cria nenhum dos dois: recebe objetos que já existem pelo construtor. Se a
  visualização deixar de existir, o gafanhoto e o vídeo continuam existindo. No diagrama, é o
  losango vazio do lado da `Visualizacao`.
- Um gafanhoto pode ter várias visualizações, e um vídeo também (`0..*`). Cada visualização tem
  exatamente um espectador e um filme (`1`).
- O construtor da `Visualizacao` chama `viuMaisUm()` no espectador e `novaView()` no filme.
  Como o `viuMaisUm()` lança um erro para quem não está logado, só gafanhotos logados criam
  visualizações.
- **Sobrecarga**: `avaliar()` tem três assinaturas: sem argumento (nota padrão), com uma nota
  (`number`) e com um percentual assistido (`{ percentual: number }`). O percentual vai num
  objeto porque `avaliar(nota: number)` e `avaliar(percentual: number)` teriam a mesma
  assinatura no TypeScript.
- A `Visualizacao` manda a nota para o `Video` com `receberNota()`. O vídeo guarda a soma e a
  quantidade de notas, e o getter `avaliacao` devolve a média (0 enquanto não houver notas).
- `Video` implementa a interface `AcoesVideo` (seta tracejada com triângulo vazio).
- `Gafanhoto` herda da `Pessoa` abstrata (seta cheia com triângulo vazio, "é um"). Os atributos da
  `Pessoa` e o `ganharExp()` são `protected` (`#`).

```mermaid
classDiagram
    class Visualizacao {
        -_espectador: Gafanhoto
        -_filme: Video
        +constructor(espectador: Gafanhoto, filme: Video)
        +get espectador() Gafanhoto
        +get filme() Video
        +avaliar() void
        +avaliar(nota: number) void
        +avaliar(nota: Percentual) void
    }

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

    class Percentual {
        <<interface>>
        +percentual: number
    }

    Visualizacao "0..*" o-- "1" Gafanhoto : espectador
    Visualizacao "0..*" o-- "1" Video : filme
    Visualizacao ..> Percentual : usa
    AcoesVideo <|.. Video : implementa
    Pessoa <|-- Gafanhoto : é um
    Pessoa ..> sexo : usa
```

`Percentual` não existe como tipo no código: é o formato `{ percentual: number }` que o
`avaliar()` aceita. Ele aparece com nome no diagrama só para caber na notação.
