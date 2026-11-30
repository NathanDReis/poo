# Aula 07 - Diagrama de classes

Classe `Lutador` do Ultra Emoji Combat. Todos os atributos são privados e lidos por getters públicos.
Os setters são privados: o cartel (vitórias, derrotas e empates) só muda pelos métodos `ganharLuta`,
`perderLuta` e `empatarLuta`, e a categoria só muda pelo `setPeso`, que chama o `setCategoria`.

```mermaid
classDiagram
    class Lutador {
        -nome: string
        -nacionalidade: string
        -idade: number
        -altura: number
        -peso: number
        -categoria: categorias
        -vitorias: number
        -derrotas: number
        -empates: number
        +constructor(nome: string, nacionalidade: string, idade: number, altura: number, peso: number, vitorias: number, derrotas: number, empates: number)
        +get getNome() string
        +get getNacionalidade() string
        +get getIdade() number
        +get getAltura() number
        +get getPeso() number
        -set setPeso(valor: number)
        +get getCategoria() categorias
        -setCategoria() void
        +get getVitorias() number
        -set setVitorias(valor: number)
        +get getDerrotas() number
        -set setDerrotas(valor: number)
        +get getEmpates() number
        -set setEmpates(valor: number)
        +apresentar() void
        +ganharLuta() void
        +perderLuta() void
        +empatarLuta() void
    }

    class categorias {
        <<enumeration>>
        Inválido
        Leve
        Médio
        Pesado
    }

    Lutador ..> categorias : usa
```

## Categorias por peso

| Peso | Categoria |
|---|---|
| menos de 52,2 kg | Inválido |
| de 52,2 kg até 70,3 kg | Leve |
| até 83,9 kg | Médio |
| até 120,2 kg | Pesado |
| acima de 120,2 kg | Inválido |

## Legenda

| Símbolo | Significado |
|---|---|
| `+` | público |
| `-` | privado |
| `#` | protegido |
| `<<enumeration>>` | lista fechada de valores possíveis |
| seta tracejada com ponta aberta | "usa" (dependência) |
