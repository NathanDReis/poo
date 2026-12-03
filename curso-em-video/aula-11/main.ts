import { Visitante } from "./Visitante.ts";
import { Aluno } from "./Aluno.ts";
import { Bolsista } from "./Bolsista.ts";
import { criarPlayground } from "../playground/playground.ts";
import { visitanteView } from "../playground/views/visitante.ts";
import { alunoMensalidadeView, bolsistaView } from "../playground/views/bolsista.ts";

// Um objeto de cada classe concreta. A Pessoa é abstrata e não entra aqui.
const v1 = new Visitante("Juvenal", 33, "M");
const a1 = new Aluno("Cláudio", 16, "M", 1111, "Informática");
const b1 = new Bolsista("Fabiana", 17, "F", 1112, "Administração", 50);

// new Pessoa("Pedro", 22, "M");   // Erro: Cannot create an instance of an abstract class.

// Variáveis de um módulo não ficam visíveis no console.
// Expor em `window` permite usar os objetos no playground e mostra cada um no palco.
Object.assign(window, { v1, a1, b1 });

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    // Da classe mais específica para a mais genérica: o Bolsista também é um Aluno,
    // então precisa vir antes para ganhar o card próprio.
    classes: [
        { classe: Bolsista, view: bolsistaView },
        { classe: Aluno, view: alunoMensalidadeView },
        { classe: Visitante, view: visitanteView },
    ],
    fontes: ["./Pessoa.ts", "./Visitante.ts", "./Aluno.ts", "./Bolsista.ts"],
    exemplos: [
        "a1.pagarMensalidade()",
        "b1.pagarMensalidade()",
        "b1.renovarBolsa()",
        "b1.cancelarBolsa()",
        "b1.bolsaPercentual = 150",
        "v1.fazerAniversario()",
        "b1 instanceof Aluno",
        "Object.getPrototypeOf(Bolsista) === Aluno",
    ],
});
