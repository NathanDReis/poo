# Aula 06 - Diagrama de classes

Interface `Controlador` e a classe `ControleRemoto`, que a implementa.

```mermaid
classDiagram
    class Controlador {
        <<interface>>
        +ligar() void
        +desligar() void
        +abrirMenu() void
        +fecharMenu() void
        +maisVolume() void
        +menosVolume() void
        +ligarMudo() void
        +desligarMudo() void
        +play() void
        +pause() void
    }

    class ControleRemoto {
        -_volume: number
        -_ligado: boolean
        -_tocando: boolean
        -_mudo: boolean
        -_menuAberto: boolean
        -_escalaVolume: passo, min, max
        +constructor()
        +get ligado() boolean
        +get volume() number
        +get tocando() boolean
        +get mudo() boolean
        +get menuAberto() boolean
        +ligar() void
        +desligar() void
        +abrirMenu() void
        +fecharMenu() void
        +maisVolume() void
        +menosVolume() void
        +ligarMudo() void
        +desligarMudo() void
        +play() void
        +pause() void
    }

    Controlador <|.. ControleRemoto : implements
```

## Legenda

| Símbolo | Significado |
|---|---|
| `+` | público |
| `-` | privado |
| `#` | protegido |
| `<<interface>>` | a caixa é uma interface |
| seta tracejada com ponta vazada | "implementa" (realização) |
