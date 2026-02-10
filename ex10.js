// Variável global (acessível em qualquer parte do código)
var mensagem = "Olá, sou uma variável GLOBAL";

function exibirMensagem() {

    // Variável local (só existe dentro da função)
    let mensagemLocal = "Olá, sou uma variável LOCAL";

    // Acessando dentro da função
    console.log(mensagem);      // funciona → variável global
    console.log(mensagemLocal); // funciona → variável local
}

// chamando a função
exibirMensagem();

// Acessando fora da função
console.log(mensagem);      // funciona → global
console.log(mensagemLocal); // ERRO → não existe fora da função

// A variável "mensagemLocal" foi declarada com "let", então seu escopo é limitado ao bloco da função "exibirMensagem". 
//Isso significa que ela não pode ser acessada fora dessa função, resultando em um erro.
