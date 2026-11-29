// Interface: a lista de serviços que um controle oferece ao mundo exterior.
// Só existe no TypeScript. No JavaScript gerado ela desaparece.

export interface Controlador {
    ligar(): void;
    desligar(): void;
    abrirMenu(): void;
    fecharMenu(): void;
    maisVolume(): void;
    menosVolume(): void;
    ligarMudo(): void;
    desligarMudo(): void;
    play(): void;
    pause(): void;
}
