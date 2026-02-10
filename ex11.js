// Variável global
var nome = "Ana";

function mostrarNomeVar() {
    // Nova variável com o mesmo nome (shadowing) usando VAR
    // Essa variável existe apenas dentro da função
    var nome = "Carlos";

    // Aqui será exibido "Carlos", pois a variável local
    // está "escondendo" a variável global
    console.log("Dentro da função com var:", nome);
}

mostrarNomeVar();

// Fora da função, a variável global continua "Ana"
console.log("Fora da função:", nome);


// Agora usando LET dentro da função

function mostrarNomeLet() {
    // Nova variável local usando LET
    // Também faz shadowing da variável global
    let nome = "Marcos";

    // Aqui será exibido "Marcos"
    console.log("Dentro da função com let:", nome);
}

mostrarNomeLet();

// Fora da função, continua sendo "Ana"
console.log("Fora da função novamente:", nome);



//Tanto var quanto let criam variáveis locais dentro da função
//que "escondem" a variável global (shadowing).

