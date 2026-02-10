/*
Vamos comparar o comportamento de LET e VAR
quando usamos variáveis com o mesmo nome dentro
de um bloco.
*/

//USANDO LET

let idade1 = 25; // variável global

if (true) {
    let idade1 = 30; // NOVA variável (existe apenas dentro do bloco)
    console.log("LET - Dentro do bloco:", idade1); // 30
}

console.log("LET - Fora do bloco:", idade1); // 25


/*
   2. USANDO VAR (não tem escopo de bloco)
*/

let idade2 = 25; // variável global

// O código abaixo causaria erro se executado diretamente:
// if (true) {
//     var idade2 = 30; // tenta redeclarar a mesma variável
// }

/*
ERRO:
SyntaxError: Identifier 'idade2' has already been declared
- VAR não respeita escopo de bloco.
- Ele tenta criar a variável no mesmo escopo da variável LET,
  causando conflito de declaração.
*/


   //3. EXEMPLO FUNCIONANDO COM VAR
   //(quando não existe LET antes)

var idade3 = 25;

if (true) {
    var idade3 = 30; // mesma variável é alterada
    console.log("VAR - Dentro do bloco:", idade3); // 30
}

console.log("VAR - Fora do bloco:", idade3); // 30


/*
LET -> possui escopo de bloco (cada bloco pode ter sua própria variável)
VAR -> possui escopo de função (ignora o bloco e altera a mesma variável)
*/
