# Aula 10 - Diagrama de classes

Exemplo da aula: `Aluno`, `Professor` e `Funcionario` herdam de `Pessoa`.

- `Pessoa` é a superclasse (classe mãe). Ela reúne o que as três tinham em comum: nome, idade, sexo,
  os getters e o `fazerAniversario`.
- As subclasses (classes filhas) declaram só o que é delas. O resto vem por herança, e por isso os
  atributos herdados não se repetem nas caixas das subclasses.
- Os atributos da `Pessoa` são protegidos (`#`): as subclasses usam `this.nome` diretamente (o `Aluno`
  e o `Professor` fazem isso nas mensagens), e quem está de fora só lê pelos getters. Os valores
  chegam à mãe pelo `super(nome, idade, sexo)`.
- Os atributos das subclasses são privados (`-`): só a própria classe acessa.
- A seta com triângulo vazio aponta da subclasse para a superclasse e se lê "é um": um `Aluno` é uma
  `Pessoa`.

```mermaid
classDiagram
    class Pessoa {
        #nome: string
        #idade: number
        #sexo: sexos
        +constructor(nome: string, idade: number, sexo: sexos)
        +fazerAniversario() void
        +get getNome() string
        +get getIdade() number
        +get getSexo() sexos
    }

    class Aluno {
        -matricula: number
        -curso: cursos
        -matriculado: boolean
        +constructor(nome: string, idade: number, sexo: sexos, matricula: number, curso: cursos)
        +cancelarMatricula() void
        +get getMatricula() number
        +get getCurso() cursos
        +get getMatriculado() boolean
    }

    class Professor {
        -especialidade: string
        -salario: number
        +constructor(nome: string, idade: number, sexo: sexos, especialidade: string, salario: number)
        +receberAumento(valor: number) void
        +get getEspecialidade() string
        +get getSalario() number
    }

    class Funcionario {
        -setor: string
        -trabalhando: boolean
        +constructor(nome: string, idade: number, sexo: sexos, setor: string, trabalhando: boolean)
        +mudarTrabalho() void
        +get getSetor() string
        +get getTrabalhando() boolean
    }

    class sexos {
        <<enumeration>>
        M
        F
    }

    class cursos {
        <<enumeration>>
        Medicina
        Engenharia
        Pedagogia
        Advocacia
        Informática
    }

    Pessoa <|-- Aluno : é um
    Pessoa <|-- Professor : é um
    Pessoa <|-- Funcionario : é um
    Pessoa ..> sexos : usa
    Aluno ..> cursos : usa
```
