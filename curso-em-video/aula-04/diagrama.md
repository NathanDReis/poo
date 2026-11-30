# Aula 04 - Diagrama de classes

Classe `ContaBancaria` com o método construtor e um getter para ler o saldo privado.

```mermaid
classDiagram
    class ContaBancaria {
        -saldo: number
        +constructor()
        +get saldo() number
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
