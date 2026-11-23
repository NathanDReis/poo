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
