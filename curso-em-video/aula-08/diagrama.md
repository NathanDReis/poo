# Aula 08 - Diagrama de classes

Classe `Luta` do Ultra Emoji Combat e a agregação com a classe `Lutador` da aula 07.
A `Luta` "tem um" desafiado e "tem um" desafiante, mas não cria os lutadores: recebe lutadores
que já existem pelo `marcarLuta`. Se a luta deixar de existir, os lutadores continuam existindo,
e por isso a relação é uma agregação, e não uma composição.

O `Lutador` aparece resumido, só com o que a `Luta` usa. A classe completa está no
[diagrama da aula 07](../aula-07/diagrama.md).

```mermaid
classDiagram
    class Luta {
        -desafiado: Lutador
        -desafiante: Lutador
        -rounds: number
        -aprovada: boolean
        +get getDesafiado() Lutador
        +get getDesafiante() Lutador
        +marcarLuta(lutadorDesafiado: Lutador, lutadorDesafiante: Lutador, roundsEscolhidos: number) void
        +lutar() void
    }

    class Lutador {
        +get getNome() string
        +get getCategoria() categorias
        +apresentar() void
        +ganharLuta() void
        +perderLuta() void
        +empatarLuta() void
    }

    Luta "0..*" o-- "0..1" Lutador : desafiado
    Luta "0..*" o-- "0..1" Lutador : desafiante
```

## Multiplicidade

- Uma `Luta` tem no máximo um desafiado e um desafiante (`0..1`). Antes do `marcarLuta`, ou se a luta
  for recusada, os dois ficam `undefined`.
- Um `Lutador` pode participar de nenhuma ou de várias lutas (`0..*`).

## Regras do `marcarLuta`

A luta só é aprovada quando todas as regras abaixo são atendidas. Se alguma falhar, o método
lança um erro e a luta fica sem lutadores e não aprovada.

| Regra | Erro |
|---|---|
| Desafiado e desafiante são lutadores diferentes | O mesmo lutador está como desafiante e desafiado. |
| Os dois estão na mesma categoria | Os lutadores devem estar na mesma categoria. |
| A categoria não é `Inválido` | Os lutadores não estão aptos para lutar. |
| Os rounds são um inteiro maior que 0 | O número de rounds precisa ser um inteiro maior que 0. |

## Como o `lutar` decide o resultado

1. Só acontece se a luta estiver aprovada.
2. Apresenta os dois lutadores.
3. Em cada round, sorteia um ponto para o desafiado, um ponto para o desafiante ou um round empatado.
4. Quem fizer mais pontos ganha a luta. Com pontos iguais, a luta empata.
5. Atualiza o cartel dos dois lutadores uma única vez e encerra a luta (`aprovada = false`).
   Para lutar de novo, é preciso marcar outra luta.

## Legenda

| Símbolo | Significado |
|---|---|
| `+` | público |
| `-` | privado |
| `#` | protegido |
| losango vazio do lado da `Luta` | agregação: a `Luta` "tem um" `Lutador`, mas não é dona dele |
| `0..1` | nenhum ou um |
| `0..*` | nenhum ou vários |
