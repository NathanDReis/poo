# Aula 03 - Diagrama de classes

Classe `ContaBancaria`, com o saldo privado: só muda pelos métodos públicos.

```mermaid
classDiagram
    class ContaBancaria {
        -saldo: number
        +constructor()
        +depositar(valor: number) void
        +sacar(valor: number) number
    }
```

## Legenda

| Símbolo | Significado |
|---|---|
| `+` | público |
| `-` | privado |
| `#` | protegido |
