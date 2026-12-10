# Plano de estudo - JavaScript e Node.js avançados

Plano separado do curso de POO. Aqui o foco é o runtime do JavaScript e do Node.js: assincronia,
concorrência, processamento de dados em fluxo e metaprogramação.

O plano segue a mesma metodologia do curso de POO (teoria, exemplos, exercícios, análise e
conclusão), com o Node.js da versão registrada em `.nvmrc`.

## Pré-requisitos

- Funções, closures e escopo.
- Objetos, protótipos e classes (Módulo 01 da biblioteca de POO).
- Callbacks e o básico de Promises.

## Módulo 001 - Event loop e assincronia

Base para todos os outros módulos: como o JavaScript executa código assíncrono em uma única thread.

- 001 - Call stack, heap e fila de tarefas
- 002 - Event loop no navegador e no Node.js
- 003 - Macrotarefas e microtarefas
- 004 - Callbacks e o problema do callback hell
- 005 - Promises: estados, encadeamento e tratamento de erros
- 006 - `Promise.all`, `allSettled`, `race` e `any`

## Módulo 002 - Async/await

- 001 - `async` e `await` sobre Promises
- 002 - Tratamento de erros com `try/catch`
- 003 - Execução sequencial e paralela
- 004 - Cancelamento com `AbortController` e `AbortSignal`
- 005 - Timeouts e retentativas
- 006 - Iteradores e geradores assíncronos (`for await...of`)
- 007 - `await` no topo do módulo (top-level await)
- 008 - Erros comuns: promises esquecidas e `await` dentro de laços

## Módulo 003 - Schedulers

Como e quando o código agendado é executado.

- 001 - `setTimeout`, `setInterval` e `setImmediate`
- 002 - `process.nextTick` e `queueMicrotask`
- 003 - Fases do event loop do Node.js (timers, poll, check, close)
- 004 - Ordem de execução entre microtarefas e macrotarefas
- 005 - `timers/promises` e agendamento com `await`
- 006 - `scheduler.wait` e `scheduler.yield`
- 007 - Bloqueio do event loop e como evitá-lo
- 008 - Debounce, throttle e filas de tarefas com limite de concorrência

## Módulo 004 - Node Streams

Processamento de dados em partes, sem carregar tudo na memória.

- 001 - `EventEmitter` e o padrão Observer
- 002 - Readable, Writable, Duplex e Transform
- 003 - Modo pausado e modo fluindo
- 004 - Backpressure e `highWaterMark`
- 005 - `pipe` e `stream.pipeline`
- 006 - Streams em modo objeto
- 007 - Streams como iteradores assíncronos
- 008 - Criando streams próprios com classes
- 009 - Web Streams API no Node.js
- 010 - Casos práticos: arquivos grandes, compressão e HTTP

## Módulo 005 - Child Process

Execução de outros programas a partir do Node.js.

- 001 - Processos e o objeto `process`
- 002 - `spawn`, `exec`, `execFile` e `fork`
- 003 - Versões síncronas e quando usá-las
- 004 - Entrada e saída padrão como streams
- 005 - Comunicação entre processos (IPC) com `fork`
- 006 - Códigos de saída e sinais
- 007 - Segurança: injeção de comandos e `shell: true`
- 008 - Módulo `cluster` para usar vários núcleos

## Módulo 006 - Worker Threads

Paralelismo real para tarefas que usam muito a CPU.

- 001 - Diferença entre concorrência e paralelismo
- 002 - Worker Threads, Child Process e cluster: quando usar cada um
- 003 - Criando um worker e trocando mensagens
- 004 - `MessageChannel` e `MessagePort`
- 005 - Transferência de dados e o algoritmo de clonagem estruturada
- 006 - `SharedArrayBuffer` e `Atomics`
- 007 - Pool de workers
- 008 - Tratamento de erros e encerramento de workers

## Módulo 007 - Symbol

- 001 - O tipo primitivo `symbol`
- 002 - Symbols como chaves de propriedades
- 003 - Registro global com `Symbol.for` e `Symbol.keyFor`
- 004 - `Symbol.iterator` e `Symbol.asyncIterator`
- 005 - `Symbol.toPrimitive` e a coerção de objetos
- 006 - `Symbol.toStringTag` e `Symbol.hasInstance`
- 007 - `Symbol.dispose` e `using` (gerenciamento de recursos)
- 008 - Outros symbols bem conhecidos

## Módulo 008 - Reflect e Proxy

- 001 - Descritores de propriedades (`Object.defineProperty`)
- 002 - A API `Reflect`
- 003 - O objeto `Proxy` e suas armadilhas (traps)
- 004 - Validação e propriedades calculadas com Proxy
- 005 - Observação de mudanças e reatividade
- 006 - Proxy revogável
- 007 - Diferença entre o objeto `Proxy` e o padrão de projeto Proxy
- 008 - Custo de desempenho e limitações

## Módulo 009 - Metaprogramação

Código que inspeciona ou altera o comportamento de outro código.

- 001 - Conceito de metaprogramação
- 002 - Introspecção: `typeof`, `instanceof`, `Object.keys` e `Reflect.ownKeys`
- 003 - Criação dinâmica de propriedades, métodos e classes
- 004 - Getters e setters dinâmicos
- 005 - Decorators do TypeScript e do JavaScript
- 006 - Metadados com decorators
- 007 - Tagged templates
- 008 - Metaprogramação com Symbol, Reflect e Proxy juntos

## Relação com o curso de POO

| Tópico deste plano | Ligação com o curso de POO |
|---|---|
| `EventEmitter` e Streams | Herança e padrão Observer (Módulo 010) |
| `Symbol.iterator` | Padrão Iterator (Módulo 010) |
| `Symbol.toPrimitive` | Polimorfismo por coerção (Módulo 005) |
| `Symbol.hasInstance` | `instanceof` e herança (Módulo 004) |
| Objeto `Proxy` | Padrão Proxy (Módulo 010) |
| Decorators | Padrão Decorator (Módulo 010) |
