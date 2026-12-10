# Como contribuir

Este é um repositório de estudos pessoal sobre Programação Orientada a Objetos com TypeScript. O conteúdo segue o ritmo e as escolhas de quem está estudando, então nem toda mudança será aceita.

## O que é bem-vindo

- Correções de erros: conceito explicado de forma errada, código que não compila, link quebrado, erro de digitação.
- Para sugestões maiores (conteúdo novo, reorganização, troca de abordagem), abra uma issue antes de fazer um pull request.

Use os modelos de issue: "Erro no conteúdo" ou "Sugestão".

## Como rodar

Requer o Node.js indicado em `.nvmrc`.

```bash
npm install
npm run typecheck   # verifica os tipos de biblioteca/ e curso-em-video/
npm run build:cev   # compila as aulas para curso-em-video/dist/
npm run build:bib   # compila a biblioteca para biblioteca/dist/
```

Para executar um arquivo: `npm run exec -- <arquivo.ts>`.

## Regras de estilo

O guia completo está em `AGENTS.md`. Em resumo:

- Textos em português do Brasil.
- Não use travessão. Use hífen (` - `) como separador, ou ponto.
- Imports relativos usam a extensão `.ts` (`import { X } from "./X.ts"`).
- No `curso-em-video/`, campos privados usam `#` até a aula 05 e o `private` do TypeScript a partir da aula 06.
- Se uma classe mudar, atualize o `diagrama.md` (Mermaid) da pasta da aula.
- Não edite arquivos de `node_modules/`.

Antes de abrir o pull request, confira se `npm run typecheck` passa.
