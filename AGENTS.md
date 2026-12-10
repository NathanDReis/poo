# AGENTS.md

Instruções para agentes que trabalham neste repositório.

## Pontuação

- Não use travessão (U+2014) em nenhum arquivo do projeto.
- Use hífen (` - `) como separador em títulos, listas, tabelas e comentários, ou ponto (`.`) quando fizer sentido no texto.
- A regra vale para todos os arquivos de texto versionados, incluindo `.md`, `.ts` e `.json`.
- Não edite arquivos de `node_modules/`: são dependências de terceiros.

## Contexto do projeto

- Repositório de estudos de Programação Orientada a Objetos com TypeScript.
- O `README.md` dá a visão geral e a estrutura de diretórios. O roteiro dos módulos fica em `biblioteca/README.md`.
- A biblioteca é a continuação do `curso-em-video/` e não repete o que as aulas já cobriram (a lista está em `biblioteca/README.md`).
- Cada tópico da biblioteca é uma pasta `biblioteca/modulo-XX-nome/NN-topico/` com `index.html` (resumo, leituras, enunciado do projeto, playground e perguntas com gabarito), `main.ts` e os `.ts` do projeto, que começam vazios para o usuário implementar.
- As páginas da biblioteca usam o CSS e o playground de `curso-em-video/`. O HTML carrega `../../dist/biblioteca/<modulo>/<topico>/main.js`.
- As perguntas usam a marcação `ol.questoes` da aula 09: o usuário responde em `.resposta-campo`, e o gabarito fica em `details.gabarito`.
- Node.js 26.13.1 em `.nvmrc`; dependências e scripts em `package.json`.
- Comandos úteis: `npm run typecheck`, `npm run build:bib` e `npm run dev:bib`.
- TypeScript: regras comuns em `tsconfig.base.json`. O `biblioteca/tsconfig.json` (navegador, DOM, `rootDir` na raiz) emite para `biblioteca/dist/`. O `curso-em-video/tsconfig.json` (navegador, DOM) emite para `curso-em-video/dist/`.
- Privado no `curso-em-video/`: até a aula 05 as classes usam `#` (como no JavaScript original). Da aula 06 em diante, usam o `private` do TypeScript.
- Diagramas de classes ficam em `diagrama.md` na pasta da aula, escritos em Mermaid (`classDiagram`). Atualize o diagrama quando a classe mudar.
- Imports relativos usam a extensão `.ts` (`import { X } from "./X.ts"`). O `rewriteRelativeImportExtensions` troca para `.js` na compilação.
- `curso-em-video/`: cada aula tem `index.html` e os `.ts` na própria pasta. O HTML carrega `../dist/aula-XX/main.js`. Compile com `npm run build:cev` ou `npm run dev:cev`. Em `main.ts`, passe os arquivos `.ts` em `fontes` para o playground mostrar o código original.
