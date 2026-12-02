// Representação visual do Visitante da aula 11: o crachá da Pessoa sem nada a mais.
// Como a classe Visitante (herança pobre), a view só herda o que a da Pessoa já tem.

import { criarPessoaView } from "./pessoa.ts";

export const visitanteView = criarPessoaView({
    detalhes: () => ["Visitante"],
});
