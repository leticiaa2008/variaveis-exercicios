function testeEscopo() {
    // "a" foi declarada com var → escopo de função
    var a = 10;

    if (true) {
        // "b" foi declarada com let → escopo de bloco (só existe dentro do if)
        let b = 20;

        console.log(a); // imprime 10 (a é acessível dentro do bloco)
        console.log(b); // imprime 20 (b existe dentro do bloco)
    }

    console.log(a); // imprime 10 (a continua acessível em toda a função)

    // A linha abaixo gera erro, pois "b" não existe fora do bloco
    console.log(b); // ReferenceError: b is not defined
}

// chamada da função
testeEscopo();
