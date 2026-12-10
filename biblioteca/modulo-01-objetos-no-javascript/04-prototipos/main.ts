import { Animal, Cachorro } from "./Bichos.ts";
import * as semClasse from "./bichos-sem-classe.ts";
import { criarPlayground } from "../../../curso-em-video/playground/playground.ts";

// O que bichos-sem-classe.ts exportar fica no console com o mesmo nome.
Object.assign(window, semClasse);

criarPlayground({
    alvo: document.querySelector<HTMLElement>("#playground"),
    classes: [Animal, Cachorro],
    fontes: ["./bichos-sem-classe.ts", "./Bichos.ts"],
    exemplos: [
        "const rex = criarCachorro('Rex')",
        "rex.apresentar()",
        "Object.getPrototypeOf(rex) === cachorro",
        "Object.getPrototypeOf(cachorro) === animal",
        "Object.hasOwn(rex, 'apresentar')",
        "rex.som = 'miau'",
        "criarCachorro('Bidu').apresentar()",
        "delete rex.som",
        "const toby = new Cachorro('Toby')",
        "toby.apresentar()",
        "Object.getPrototypeOf(toby) === Cachorro.prototype",
        "Object.getPrototypeOf(Cachorro.prototype) === Animal.prototype",
        "Object.getPrototypeOf(Cachorro).name",
        "Animal.prototype.dormir = function () { return `${this.nome} dormiu` }",
        "toby.dormir()",
        "rex instanceof Animal",
        "Object.setPrototypeOf(rex, Animal.prototype)",
        "rex instanceof Animal",
    ],
});
