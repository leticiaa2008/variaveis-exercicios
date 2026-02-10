"use strict"; // Ativa o Strict Mode (modo estrito do JavaScript)

/*
No modo estrito, o JavaScript NÃO permite criar variáveis
sem usar var, let ou const.
A linha abaixo gera erro.
*/

// minhaVariavel = 10; // ReferenceError: minhaVariavel is not defined

/*
Isso acontece porque, sem o strict mode, o JavaScript criaria
automaticamente uma variável global, o que pode causar erros
difíceis de detectar. O strict mode impede isso.
*/

// Forma correta (declarando a variável)

let minhaVariavel = 10; // variável declarada corretamente
console.log(minhaVariavel); // imprime 10

/*
- Sem strict mode: variável poderia ser criada automaticamente.
- Com strict mode: é obrigatório declarar usando var, let ou const.
*/
