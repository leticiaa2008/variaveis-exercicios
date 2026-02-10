//A principal diferença é que var possui escopo de função ou global, sendo içada (hoisting) e inicializada com undefined. Já let e const possuem escopo de bloco {...} (como if, for ou {}), não sendo acessíveis fora dele e sofrendo hoisting sem inicialização, gerando erros se acessadas antes. 
//var: Escopo de função. Pode ser redeclarada e atualizada no mesmo escopo. Se definida dentro de um bloco {...}, ela vaza para fora dele.
//let: Escopo de bloco. Pode ser atualizada, mas não pode ser redeclarada no mesmo escopo. Ideal para variáveis que mudam de valor.
//const: Escopo de bloco. Não pode ser atualizada nem redeclarada. Deve ser inicializada na declaração e é usada para valores imutáveis (constantes). 

var x = 10;
var x = 20; // permitido
console.log(x);
//Não tem erro, pois var permite reatribuição de valor. O valor de pi será atualizado para 3.20 e impresso no console.

let y = 10;
y = 25;
console.log(y);
//Não tem erro, pois let permite reatribuição de valor. O valor de y será atualizado para 25 e impresso no console.

const z = 10;
z = 30;
console.log(z);
//Erro: não pode reatribuir um valor a uma constante.