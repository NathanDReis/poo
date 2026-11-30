# Aula 02 - Diagrama de classes

Classe `Caneta`, com todos os atributos e métodos públicos.

```mermaid
classDiagram
    class Caneta {
        +modelo: string
        +cor: string
        +ponta: number
        +carga: number
        +tampada: boolean
        +rabiscar() void
        +tampar() void
        +destampar() void
        +recarregar() void
    }
```

## Legenda

| Símbolo | Significado |
|---|---|
| `+` | público |
| `-` | privado |
| `#` | protegido |
