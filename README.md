# Curso de Programação Orientada a Objetos

O objetivo deste projeto é consolidar e aprofundar os conhecimentos sobre **Programação Orientada a Objetos (POO)**, estudando seus fundamentos, conceitos, princípios, técnicas de modelagem e padrões de projeto.

O aprendizado será desenvolvido por meio de estudos teóricos, exemplos práticos, exercícios individuais e um projeto integrador, permitindo compreender não apenas como implementar cada conceito, mas também quando e por que utilizá-lo.

## Status do projeto

O projeto está em andamento. O plano completo está descrito abaixo, mas nem tudo foi feito ainda.

| Parte | Situação |
|---|---|
| [`curso-em-video/`](curso-em-video/README.md) | Concluído - as 15 aulas da playlist, com código e playground no navegador |
| [Módulo 001 - Fundamentos](biblioteca/MODULO-001-fundamentos/README.md) | Em andamento - pastas dos 12 conceitos criadas com modelos a preencher; o conceito 001 já tem referências reunidas |
| Módulos 002 a 012 | Planejados - apenas o roteiro neste README |
| Projeto integrador | Planejado - pasta ainda não criada |
| [`javascript-avancado/`](javascript-avancado/README.md) | Planejado - apenas o plano de estudo |

## Tecnologias

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6.svg?style=for-the-badge&logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-323330.svg?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![NodeJS](https://img.shields.io/badge/Node.js-43853D.svg?style=for-the-badge&logo=node.js&logoColor=white)

- **TypeScript:** linguagem principal para implementação dos conceitos.
- **JavaScript:** utilizado para comparações e compreensão do modelo de objetos baseado em protótipos.
- **Node.js:** ambiente de execução. Versão recomendada 26.13.1 (em `.nvmrc`), mínima 18.
- **Git:** controle de versão do projeto.

## Configuração do ambiente

A versão recomendada do Node.js está registrada em `.nvmrc`. O projeto também funciona a partir do Node.js 18 (testado no 18.20.8), mas as versões 18 e 20 já estão fora de suporte. No diretório do projeto:

```bash
nvm use
npm install
```

Para executar um exemplo TypeScript:

```bash
npm run exec -- biblioteca/MODULO-001-fundamentos/001-oop/exemplos/001-exemplo-basico.ts
```

Para verificar os tipos de todos os arquivos do projeto (`biblioteca/` e `curso-em-video/`):

```bash
npm run typecheck
```

### TypeScript nos dois projetos

As regras comuns ficam em `tsconfig.base.json`. Cada projeto estende essa base com o que precisa:

- `tsconfig.json` (raiz): `biblioteca/` e `projeto-integrador/` (esta pasta ainda será criada). Roda no Node com `tsx`, sem gerar `.js`.
- `curso-em-video/tsconfig.json`: roda no navegador, com as APIs do DOM, e gera os `.js` em `curso-em-video/dist/`.

As páginas do `curso-em-video/` carregam os arquivos de `dist/`, que não são versionados. Antes de abrir as aulas, compile:

```bash
npm run build:cev   # compila uma vez
npm run dev:cev     # recompila a cada alteração nos .ts
```

As páginas usam módulos ES, então precisam ser abertas por um servidor local (por exemplo, a extensão Live Server), e não direto pelo arquivo.

As aulas também ficam publicadas no GitHub Pages, em [https://nathandreis.github.io/poo/](https://nathandreis.github.io/poo/), para estudar só pelo navegador. O deploy é automático a cada push na `main`, pelo workflow `.github/workflows/pages.yml`.

Os links de todos os vídeos da [playlist do curso de POO do Curso em Vídeo](https://www.youtube.com/playlist?list=PLHz_AreHm4dkqe2aR0tQK74m8SFe-aGsY) estão em [curso-em-video/README.md](curso-em-video/README.md).

Os conceitos avançados de JavaScript e Node.js (assincronia, streams, processos, workers e metaprogramação) ficam em um plano separado: [javascript-avancado/README.md](javascript-avancado/README.md).

## Objetivos

- Compreender profundamente os fundamentos da POO.
- Dominar os quatro pilares da programação orientada a objetos.
- Entender os relacionamentos entre objetos e classes.
- Conhecer os recursos de orientação a objetos disponíveis no TypeScript.
- Aplicar boas práticas e princípios de desenvolvimento.
- Compreender padrões de projeto e suas aplicações.
- Desenvolver habilidades de modelagem e arquitetura de software.
- Aprender a identificar problemas de organização, acoplamento e coesão.
- Aplicar os conhecimentos em um projeto de maior complexidade.

## Metodologia de estudo

O curso será dividido em módulos, cada um responsável por um conjunto de conceitos relacionados.

Cada conceito será estudado individualmente na biblioteca de exemplos, seguindo uma estrutura padronizada:

1. **Teoria:** definição, funcionamento, características e finalidade do conceito.
2. **Exemplos:** implementações práticas e situações de utilização.
3. **Exercícios:** atividades para fixação e aplicação do conhecimento.
4. **Análise:** vantagens, desvantagens, limitações e possíveis aplicações.
5. **Conclusão:** síntese individual do conceito e dos conhecimentos adquiridos.

Após o estudo dos conceitos, seus conhecimentos serão aplicados progressivamente no projeto integrador.

---

# Estrutura do curso

## Módulo 001 - Fundamentos da Programação Orientada a Objetos

Introdução aos elementos fundamentais que constituem o paradigma orientado a objetos.

**Roteiro do módulo:** [biblioteca/MODULO-001-fundamentos/README.md](biblioteca/MODULO-001-fundamentos/README.md)

- 001 - O que é Programação Orientada a Objetos?
- 002 - Paradigmas de programação
- 003 - Classes e objetos
- 004 - Instâncias e identidade dos objetos
- 005 - Atributos e propriedades
- 006 - Métodos e comportamentos
- 007 - Estado e comportamento
- 008 - Construtores
- 009 - Palavra-chave `this`
- 010 - Protótipos e cadeia de protótipos no JavaScript
- 011 - Classes no JavaScript e TypeScript
- 012 - Diferenças entre programação procedural e orientada a objetos

## Módulo 002 - Encapsulamento

Estudo do controle de acesso e proteção dos dados e comportamentos de um objeto.

- 001 - Conceito de encapsulamento
- 002 - Modificadores de acesso
- 003 - Public, private e protected
- 004 - Getters e setters
- 005 - Propriedades readonly
- 006 - Validação e proteção do estado interno
- 007 - Invariantes de objetos
- 008 - Encapsulamento e ocultação de informações
- 009 - Vantagens e limitações do encapsulamento

## Módulo 003 - Abstração

Estudo da representação de elementos do mundo real e da complexidade de sistemas por meio de modelos simplificados.

- 001 - Conceito de abstração
- 002 - Identificação de entidades e responsabilidades
- 003 - Modelagem de objetos
- 004 - Classes abstratas
- 005 - Métodos abstratos
- 006 - Interfaces
- 007 - Contratos e implementação
- 008 - Abstração e separação de responsabilidades
- 009 - Abstração na prática

## Módulo 004 - Herança

Estudo do compartilhamento e especialização de características entre classes.

- 001 - Conceito de herança
- 002 - Relação entre classe base e classe derivada
- 003 - Herança simples
- 004 - Palavra-chave extends
- 005 - Palavra-chave super
- 006 - Herança de atributos e métodos
- 007 - Sobrescrita de métodos (override)
- 008 - Especialização de classes
- 009 - Herança e cadeia de protótipos
- 010 - Limitações da herança
- 011 - Composição em vez de herança
- 012 - Exceções personalizadas (herança de `Error`)

## Módulo 005 - Polimorfismo

Estudo da capacidade de diferentes objetos responderem de maneiras distintas a uma mesma operação.

- 001 - Conceito de polimorfismo
- 002 - Classificação dos tipos de polimorfismo (universal e ad hoc)
- 003 - Polimorfismo por sobrescrita
- 004 - Polimorfismo por subtipagem (inclusão)
- 005 - Polimorfismo utilizando interfaces
- 006 - Polimorfismo utilizando classes abstratas
- 007 - Polimorfismo e contratos
- 008 - Sobrecarga de métodos (overload)
- 009 - Sobrecarga de construtores e suas limitações no TypeScript
- 010 - Polimorfismo paramétrico (generics)
- 011 - Polimorfismo por coerção
- 012 - Duck typing
- 013 - Polimorfismo e tipagem estrutural
- 014 - Aplicações práticas do polimorfismo

## Módulo 006 - Relacionamentos entre Objetos

Estudo das diferentes formas de relacionamento e colaboração entre objetos.

- 001 - Associação
- 002 - Associação unidirecional
- 003 - Associação bidirecional
- 004 - Agregação
- 005 - Composição
- 006 - Dependência
- 007 - Cardinalidade e multiplicidade
- 008 - Relacionamentos entre classes
- 009 - Diferenças entre associação, agregação e composição
- 010 - Composição de objetos na prática

## Módulo 007 - Recursos Avançados de POO

Estudo de recursos da linguagem e técnicas que ampliam as possibilidades de implementação orientada a objetos.

- 001 - Métodos e propriedades estáticas
- 002 - Palavra-chave static
- 003 - Classes genéricas
- 004 - Métodos genéricos
- 005 - Restrições de tipos (Generic Constraints)
- 006 - Interfaces genéricas
- 007 - Tipos utilitários aplicados a objetos
- 008 - Imutabilidade
- 009 - Objetos imutáveis
- 010 - Composição de comportamentos
- 011 - Mixins
- 012 - Classes finais e limitações do TypeScript
- 013 - Métodos e propriedades opcionais
- 014 - Type Guards e Narrowing em hierarquias de objetos
- 015 - Tipagem estrutural e compatibilidade de tipos
- 016 - Igualdade de objetos: comparação por referência e por valor

## Módulo 008 - Princípios de Desenvolvimento

Estudo dos princípios que orientam a construção de sistemas organizados, flexíveis e sustentáveis.

- 001 - Princípio da responsabilidade única (SRP)
- 002 - Princípio aberto/fechado (OCP)
- 003 - Princípio da substituição de Liskov (LSP)
- 004 - Princípio da segregação de interfaces (ISP)
- 005 - Princípio da inversão de dependência (DIP)
- 006 - SOLID na prática
- 007 - DRY (Don't Repeat Yourself)
- 008 - KISS (Keep It Simple, Stupid)
- 009 - YAGNI (You Aren't Gonna Need It)
- 010 - Lei de Demeter
- 011 - Composição sobre herança
- 012 - Coesão
- 013 - Acoplamento
- 014 - Responsabilidade e separação de interesses

## Módulo 009 - Modelagem e UML

Estudo da representação visual de sistemas e seus relacionamentos antes e durante a implementação.

- 001 - Introdução à UML
- 002 - Diagrama de classes
- 003 - Representação de atributos e métodos
- 004 - Visibilidade e modificadores
- 005 - Herança em diagramas
- 006 - Associação, agregação e composição em diagramas
- 007 - Dependência entre classes
- 008 - Multiplicidade e cardinalidade
- 009 - Diagrama de objetos
- 010 - Modelagem de sistemas orientados a objetos
- 011 - Transformação de diagramas em código

## Módulo 010 - Padrões de Projeto (Design Patterns)

Estudo de soluções recorrentes para problemas comuns no desenvolvimento de software.

### Padrões criacionais

- 001 - Factory Method
- 002 - Abstract Factory
- 003 - Builder
- 004 - Singleton
- 005 - Prototype

### Padrões estruturais

- 006 - Adapter
- 007 - Bridge
- 008 - Composite
- 009 - Decorator
- 010 - Facade
- 011 - Flyweight
- 012 - Proxy

### Padrões comportamentais

- 013 - Chain of Responsibility
- 014 - Command
- 015 - Iterator
- 016 - Mediator
- 017 - Memento
- 018 - Observer
- 019 - State
- 020 - Strategy
- 021 - Template Method
- 022 - Visitor

## Módulo 011 - Arquitetura e Organização de Software

Estudo da organização de sistemas e da separação de responsabilidades em projetos maiores.

- 001 - Organização de código orientado a objetos
- 002 - Separação de responsabilidades
- 003 - Arquitetura em camadas
- 004 - Camadas de apresentação, aplicação e domínio
- 005 - Injeção de dependência (DI)
- 006 - Inversão de controle (IoC)
- 007 - Containers de dependência
- 008 - Clean Architecture
- 009 - Arquitetura Hexagonal (Ports and Adapters)
- 010 - Domain-Driven Design (DDD)
- 011 - Entidades e objetos de valor (Value Objects)
- 012 - Agregados e raízes de agregados
- 013 - Serviços de domínio
- 014 - Repositórios e contratos
- 015 - Eventos de domínio
- 016 - Organização de projetos escaláveis

## Módulo 012 - Testes, Refatoração e Qualidade de Código

Estudo de técnicas para verificar, melhorar e manter sistemas orientados a objetos.

- 001 - Testes de software
- 002 - Testes unitários
- 003 - Testes de classes e métodos
- 004 - Testes de integração
- 005 - Isolamento de dependências
- 006 - Mocks, Stubs e Spies
- 007 - Testes de contratos
- 008 - Refatoração
- 009 - Code Smells
- 010 - Identificação de responsabilidades inadequadas
- 011 - Redução de acoplamento
- 012 - Melhoria da coesão
- 013 - Evolução e manutenção de sistemas orientados a objetos

---

# Projeto integrador - Sistema de Biblioteca

O projeto integrador consiste no desenvolvimento de um sistema de gerenciamento de biblioteca, construído progressivamente durante o curso.

O objetivo é aplicar os conceitos estudados em um sistema que possua entidades, relacionamentos, regras de negócio, responsabilidades e diferentes níveis de organização arquitetural.

### Entidades iniciais

- Livro
- Pessoa
- Usuário
- Bibliotecário
- Empréstimo
- Biblioteca
- Catálogo

### Evolução do projeto

| Etapa | Conteúdo aplicado |
|---|---|
| 001 - Modelagem inicial | Classes, objetos, atributos e métodos |
| 002 - Proteção dos dados | Encapsulamento e validações |
| 003 - Abstração | Interfaces e classes abstratas |
| 004 - Especialização | Herança e sobrescrita |
| 005 - Comportamentos | Polimorfismo |
| 006 - Relacionamentos | Associação, agregação e composição |
| 007 - Recursos avançados | Generics, static e imutabilidade |
| 008 - Qualidade | SOLID e demais princípios |
| 009 - Modelagem | Diagramas UML |
| 010 - Design Patterns | Aplicação de padrões adequados |
| 011 - Arquitetura | Camadas, DI e organização do domínio |
| 012 - Testes e refatoração | Testes, melhorias e manutenção |

O projeto deverá evoluir conforme os conhecimentos forem adquiridos, evitando antecipar conceitos que ainda não foram estudados.

---

# Estrutura de diretórios

A organização do repositório será dividida em duas partes principais: a biblioteca de conceitos e o projeto integrador.

```text
.
├── .nvmrc
├── package.json
├── tsconfig.base.json
├── tsconfig.json
├── README.md
│
├── biblioteca/
│   ├── MODULO-001-fundamentos/
│   │   ├── 001-oop/
│   │   │   ├── README.md
│   │   │   ├── teoria.md
│   │   │   ├── exemplos/
│   │   │   ├── exercicios/
│   │   │   └── conclusao.md
│   │   ├── 002-paradigmas/
│   │   ├── 003-classes-e-objetos/
│   │   ├── ...
│   │   └── README.md
│   │
│   ├── MODULO-002-encapsulamento/
│   ├── MODULO-003-abstracao/
│   ├── MODULO-004-heranca/
│   ├── MODULO-005-polimorfismo/
│   ├── MODULO-006-relacionamentos/
│   ├── MODULO-007-recursos-avancados/
│   ├── MODULO-008-principios/
│   ├── MODULO-009-uml/
│   ├── MODULO-010-design-patterns/
│   ├── MODULO-011-arquitetura/
│   └── MODULO-012-testes-e-refatoracao/
│
├── curso-em-video/
│   ├── tsconfig.json
│   ├── index.html
│   ├── aula-01/
│   │   ├── index.html
│   │   └── main.ts
│   ├── ...
│   ├── playground/
│   └── dist/            (gerado pelo build, não versionado)
│
├── projeto-integrador/
│   └── sistema-biblioteca/
│       ├── README.md
│       ├── docs/
│       │   ├── requisitos.md
│       │   ├── modelagem/
│       │   └── decisoes-arquiteturais/
│       ├── src/
│       │   ├── domain/
│       │   ├── application/
│       │   ├── infrastructure/
│       │   └── presentation/
│       └── tests/
│
└── docs/
    ├── glossario.md
    ├── referencias.md
    └── progresso.md
```

*Observação: a árvore acima mostra a organização planejada. Hoje existem apenas `biblioteca/MODULO-001-fundamentos/`, `curso-em-video/` e `javascript-avancado/`; os demais módulos, `projeto-integrador/` e `docs/` ainda serão criados. A estrutura interna do projeto integrador é uma previsão de organização futura. Ela será implementada e ajustada conforme os módulos de arquitetura forem estudados.*

## Padrão de organização dos conceitos

Cada conceito estudado deverá possuir uma pasta independente, seguindo o padrão:

```text
001-nome-do-conceito/
├── README.md
├── teoria.md
├── exemplos/
│   ├── 001-exemplo-basico.ts
│   ├── 002-exemplo-pratico.ts
│   └── 003-exemplo-avancado.ts
├── exercicios/
│   ├── README.md
│   ├── 001-exercicio.ts
│   └── 002-exercicio.ts
└── conclusao.md
```

### Responsabilidade de cada arquivo

- `README.md`: apresentação do conceito, objetivos e navegação.
- `teoria.md`: explicação detalhada do conteúdo.
- `exemplos/`: implementações práticas, organizadas por dificuldade.
- `exercicios/`: atividades para praticar sem depender dos exemplos prontos.
- `conclusao.md`: análise individual do conceito, aprendizados e considerações finais.

## Critérios de conclusão dos módulos

Um módulo será considerado concluído quando:

- Todos os conceitos tiverem sido documentados.
- Os exemplos estiverem implementados e compreendidos.
- Os exercícios tiverem sido resolvidos.
- As conclusões individuais estiverem registradas.
- Os conhecimentos tiverem sido aplicados, quando pertinente, no projeto integrador.

## Referências

As referências de cada conceito ficam na seção "Referências" do respectivo `teoria.md`. Um arquivo geral `docs/referencias.md`, com documentação oficial, livros, artigos e materiais complementares, ainda será criado.

**Documentação principal:**
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)

## Contribuindo

Este é um repositório de estudos pessoal, mas correções são bem-vindas. Veja como reportar erros e sugerir mudanças em [CONTRIBUTING.md](CONTRIBUTING.md).

## Licença

O código está sob a licença [MIT](LICENSE) e os textos sob a [CC BY 4.0](LICENSE-CONTEUDO.md). Os vídeos e o material original do Curso em Vídeo pertencem aos seus autores e não estão incluídos nessas licenças.

---

**Autor:** Nathan David Reis

**Início:** 23/11/2026