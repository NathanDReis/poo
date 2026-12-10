# Curso de Programação Orientada a Objetos

O objetivo deste projeto é consolidar e aprofundar os conhecimentos sobre **Programação Orientada a Objetos (POO)**, estudando seus fundamentos, princípios, técnicas de modelagem e padrões de projeto.

O estudo começou pela [playlist de POO do Curso em Vídeo](curso-em-video/README.md) e continua na [biblioteca de tópicos](biblioteca/README.md), que deixa de fora o que as aulas já cobriram. Cada tópico tem leituras, um resumo, um projeto pequeno com playground no navegador e perguntas para responder.

## Status do projeto

| Parte | Situação |
|---|---|
| [`curso-em-video/`](curso-em-video/README.md) | Concluído - as 15 aulas da playlist, com código e playground no navegador |
| [`biblioteca/`](biblioteca/README.md) - Módulo 01 | Pronto para estudar - 5 tópicos sobre o que há por baixo dos objetos no JavaScript |
| [`biblioteca/`](biblioteca/README.md) - Módulos 02 a 09 | Planejados - apenas o roteiro |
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

Para verificar os tipos de todos os arquivos do projeto (`biblioteca/` e `curso-em-video/`):

```bash
npm run typecheck
```

### TypeScript nos dois projetos

As regras comuns ficam em `tsconfig.base.json`. Os dois projetos rodam no navegador, com as APIs do DOM, e cada um estende essa base:

- `curso-em-video/tsconfig.json`: gera os `.js` em `curso-em-video/dist/`.
- `biblioteca/tsconfig.json`: gera os `.js` em `biblioteca/dist/`. Os tópicos reaproveitam o CSS e o playground de `curso-em-video/`, por isso o `rootDir` é a raiz do repositório.

As páginas carregam os arquivos de `dist/`, que não são versionados. Antes de abrir, compile:

```bash
npm run build:cev   # curso em vídeo, compila uma vez
npm run dev:cev     # curso em vídeo, recompila a cada alteração
npm run build:bib   # biblioteca, compila uma vez
npm run dev:bib     # biblioteca, recompila a cada alteração
```

As páginas usam módulos ES, então precisam ser abertas por um servidor local (por exemplo, a extensão Live Server) iniciado na raiz do repositório, e não direto pelo arquivo.

As aulas do curso em vídeo também ficam publicadas no GitHub Pages, em [https://nathandreis.github.io/poo/](https://nathandreis.github.io/poo/), para estudar só pelo navegador. O deploy é automático a cada push na `main`, pelo workflow `.github/workflows/pages.yml`. A biblioteca ainda não é publicada.

Os links de todos os vídeos da [playlist do curso de POO do Curso em Vídeo](https://www.youtube.com/playlist?list=PLHz_AreHm4dkqe2aR0tQK74m8SFe-aGsY) estão em [curso-em-video/README.md](curso-em-video/README.md).

Os conceitos avançados de JavaScript e Node.js (assincronia, streams, processos, workers e metaprogramação) ficam em um plano separado: [javascript-avancado/README.md](javascript-avancado/README.md).

## Objetivos

- Compreender profundamente os fundamentos da POO.
- Entender o que acontece por baixo das classes no JavaScript e no TypeScript.
- Conhecer os recursos de orientação a objetos disponíveis no TypeScript.
- Aplicar boas práticas e princípios de desenvolvimento.
- Compreender padrões de projeto e suas aplicações.
- Desenvolver habilidades de modelagem e arquitetura de software.
- Aprender a identificar problemas de organização, acoplamento e coesão.

## Metodologia de estudo

Cada tópico da biblioteca é uma pasta com um `index.html` e os arquivos `.ts` de um projeto pequeno. O estudo segue quatro passos:

1. **Leituras:** os links de referência do tópico, a parte principal do estudo.
2. **Resumo:** a síntese da matéria, no próprio `index.html`.
3. **Projeto:** uma implementação pequena, testada no playground do navegador, como no curso em vídeo.
4. **Perguntas:** respondidas no próprio `index.html`, com gabarito para conferir depois.

O roteiro completo dos módulos, e a lista do que já foi visto no curso em vídeo, estão em [biblioteca/README.md](biblioteca/README.md).

# Estrutura de diretórios

```text
.
├── .nvmrc
├── package.json
├── tsconfig.base.json
├── README.md
│
├── curso-em-video/
│   ├── tsconfig.json
│   ├── index.html
│   ├── global.css
│   ├── aula-01/
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── diagrama.md
│   ├── ...
│   ├── playground/
│   └── dist/            (gerado pelo build, não versionado)
│
├── biblioteca/
│   ├── tsconfig.json
│   ├── README.md
│   ├── index.html
│   ├── modulo-01-objetos-no-javascript/
│   │   ├── 01-paradigmas/
│   │   │   ├── index.html
│   │   │   ├── main.ts
│   │   │   └── (arquivos .ts do projeto)
│   │   └── ...
│   └── dist/            (gerado pelo build, não versionado)
│
└── javascript-avancado/
    └── README.md
```

## Referências

As leituras de cada tópico ficam no `index.html` do tópico.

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