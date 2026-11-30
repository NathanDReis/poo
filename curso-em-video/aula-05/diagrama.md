# Aula 05 - Diagrama de classes

Classe `ContaBanco`. Todos os atributos são privados e lidos por getters. Só o `dono` tem setter.
O tipo da conta aceita apenas `CC` (conta corrente) ou `CP` (conta poupança).

```mermaid
classDiagram
    class ContaBanco {
        -numConta: number
        -tipo: TipoConta
        -dono: string
        -saldo: number
        -status: boolean
        +constructor(dono: string)
        +get numConta() number
        +get tipo() TipoConta
        +get dono() string
        +set dono(dono: string)
        +get saldo() number
        +get status() boolean
        +abrirConta(tipo: TipoConta) void
        +fecharConta() void
        +depositar(valor: number) void
        +sacar(valor: number) void
        +pagarMensal() void
    }

    class TipoConta {
        <<enumeration>>
        CC
        CP
    }

    ContaBanco ..> TipoConta : usa
```

## Legenda

| Símbolo | Significado |
|---|---|
| `+` | público |
| `-` | privado |
| `#` | protegido |
| `<<enumeration>>` | lista fechada de valores possíveis |
| seta tracejada com ponta aberta | "usa" (dependência) |
