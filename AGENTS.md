# AGENTS.md

Instruções para agentes que trabalham neste repositório.

## Pontuação

- Não use travessão (U+2014) em nenhum arquivo do projeto.
- Use hífen (` - `) como separador em títulos, listas, tabelas e comentários, ou ponto (`.`) quando fizer sentido no texto.
- A regra vale para todos os arquivos de texto versionados, incluindo `.md`, `.ts` e `.json`.
- Não edite arquivos de `node_modules/`: são dependências de terceiros.

## Contexto do projeto

- Repositório de estudos de Programação Orientada a Objetos com TypeScript.
- O `README.md` descreve os 12 módulos do curso e a estrutura de diretórios.
- A biblioteca de conceitos fica em `biblioteca/MODULO-001-fundamentos/`, com um README por conceito.
- Cada conceito segue o padrão: `README.md`, `teoria.md`, `exemplos/`, `exercicios/` e `conclusao.md`.
- Node.js 26.13.1 em `.nvmrc`; dependências e scripts em `package.json`.
- Comandos úteis: `npm run typecheck` e `npm run exec -- <arquivo.ts>`.
- TypeScript: regras comuns em `tsconfig.base.json`. O `tsconfig.json` da raiz cobre `biblioteca/` (Node, sem emitir). O `curso-em-video/tsconfig.json` cobre as aulas (navegador, DOM) e emite para `curso-em-video/dist/`.
- Privado no `curso-em-video/`: até a aula 05 as classes usam `#` (como no JavaScript original). Da aula 06 em diante, usam o `private` do TypeScript.
- Diagramas de classes ficam em `diagrama.md` na pasta da aula, escritos em Mermaid (`classDiagram`). Atualize o diagrama quando a classe mudar.
- Imports relativos usam a extensão `.ts` (`import { X } from "./X.ts"`). O `rewriteRelativeImportExtensions` troca para `.js` na compilação.
- `curso-em-video/`: cada aula tem `index.html` e os `.ts` na própria pasta. O HTML carrega `../dist/aula-XX/main.js`. Compile com `npm run build:cev` ou `npm run dev:cev`. Em `main.ts`, passe os arquivos `.ts` em `fontes` para o playground mostrar o código original.
