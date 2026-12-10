# Biblioteca de tópicos

Continuação do [curso em vídeo](../curso-em-video/README.md). O roteiro deixa de fora o que as 15 aulas já cobriram e junta os assuntos que se repetiam.

[Voltar ao README principal](../README.md)

## Como estudar

Cada tópico é uma pasta com:

- `index.html`: resumo da matéria, leituras, enunciado do projeto, playground e perguntas.
- Os arquivos `.ts` do projeto, que começam vazios para você implementar.

Para cada tópico:

1. Leia as **leituras** (os links do `index.html`). Elas são a parte principal do estudo.
2. Revise o **resumo**.
3. Implemente o **projeto** e teste no playground, como no curso em vídeo.
4. Responda as **perguntas** no campo `Sua resposta`, direto no `index.html`, e só depois abra o gabarito.

## Executando

As páginas usam o CSS e o playground de `curso-em-video/`, então abra o servidor local (por exemplo, o Live Server) na **raiz do repositório**, não dentro de `biblioteca/`.

```bash
npm run dev:bib     # recompila a cada alteração nos .ts
npm run build:bib   # compila uma vez
```

Depois abra `biblioteca/index.html`. Os `.js` gerados ficam em `biblioteca/dist/`, que não é versionado.

## Já visto no curso em vídeo

Estes assuntos não têm tópico próprio. Quando um tópico depende deles, ele indica a aula.

- O que é POO, classes, objetos, atributos, métodos, estado e construtores (aulas 01 a 05).
- Visibilidade, getters, setters e encapsulamento (aulas 03, 04 e 06).
- Interfaces e classes abstratas no básico (aulas 06, 11 e 14).
- Associação e agregação (aulas 07 e 08).
- Herança com `extends`, `super`, `protected` e sobrescrita (aulas 10 e 11).
- Polimorfismo de sobreposição e de sobrecarga (aulas 12 e 13).
- Diagrama de classes em Mermaid (o `diagrama.md` de cada aula).

## Roteiro

| Módulo | Situação |
|---|---|
| 01 - Objetos no JavaScript | Pronto para estudar |
| 02 a 09 | Planejados |

### Módulo 01 - Objetos no JavaScript

O que acontece por baixo das classes que você escreveu no curso em vídeo.

1. [Paradigmas: procedural, orientado a objetos e funcional](modulo-01-objetos-no-javascript/01-paradigmas/index.html)
2. [Identidade, igualdade e cópia de objetos](modulo-01-objetos-no-javascript/02-identidade-e-igualdade/index.html)
3. [`this` e contexto de execução](modulo-01-objetos-no-javascript/03-this-e-contexto/index.html)
4. [Protótipos e a cadeia de protótipos](modulo-01-objetos-no-javascript/04-prototipos/index.html)
5. [O que `class` vira em JavaScript](modulo-01-objetos-no-javascript/05-classes-por-baixo/index.html)

### Módulo 02 - Estado válido

1. Invariantes e validação: um objeto que nunca fica num estado inválido
2. Erros personalizados (herança de `Error`)
3. Imutabilidade: `readonly`, `Readonly<T>`, `Object.freeze` e métodos que devolvem um objeto novo
4. Membros `static` e métodos de fábrica

### Módulo 03 - Tipos e contratos no TypeScript

1. Interface, classe abstrata ou `type`: quando usar cada um
2. Tipagem estrutural e duck typing
3. Generics: classes, métodos e restrições
4. Type guards e narrowing (`instanceof`, `in` e uniões discriminadas)
5. Tipos utilitários: `Partial`, `Pick`, `Omit`, `Record` e `Readonly`

### Módulo 04 - Herança e composição

1. Limites da herança: classe base frágil e hierarquias rígidas
2. Composição em vez de herança
3. Mixins

### Módulo 05 - Princípios de design

1. Coesão e responsabilidade única (SRP)
2. Aberto/fechado (OCP)
3. Substituição de Liskov (LSP)
4. Segregação de interfaces (ISP)
5. Inversão de dependência (DIP)
6. Acoplamento e Lei de Demeter
7. DRY, KISS e YAGNI

### Módulo 06 - Modelagem

1. Do problema às classes: substantivos, verbos e cartões CRC
2. Diagrama de sequência

### Módulo 07 - Padrões de projeto

Padrões parecidos foram agrupados num mesmo tópico.

1. Factory Method e Abstract Factory
2. Builder
3. Singleton, e por que um módulo ES já resolve
4. Adapter e Facade
5. Decorator e Proxy
6. Composite
7. Strategy e State
8. Observer
9. Command e Memento
10. Template Method e Chain of Responsibility
11. Iterator, com `Symbol.iterator` e geradores
12. Visão geral dos demais: Prototype, Bridge, Flyweight, Mediator e Visitor

### Módulo 08 - Arquitetura

1. Camadas e separação de responsabilidades
2. Injeção de dependência e inversão de controle
3. Arquitetura hexagonal e Clean Architecture
4. Entidades e objetos de valor
5. Agregados e repositórios
6. Serviços e eventos de domínio

### Módulo 09 - Testes e refatoração

1. Testes unitários de classes com `node:test`
2. Dublês de teste: stub, mock, spy e fake
3. Testes de integração
4. Code smells e refatoração
