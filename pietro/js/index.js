let frases = [
    "Luke, eu sou seu Pai! - Star Wars",
    "Vingadores, Avante! - Vingadores Ultimato",
    "Eu sou a velocidade! - Carros 1",
    "Eu sou inevitável! - Vingadores Guerra Infinita",
    "O que fazemos na vida, ecoa na eternidade -  Gladiador",
    "Você não traiu a nós, mas sim a Si mesmo - Transformes: O Lado oculto da Lua",
    "As pessoas que são loucas o suficiente para pensar que podem mudar o mundo são as que o fazem - Jobs",
    "Às vezes, são pessoas das quais ninguem imagina nada que fazem as coisas que ninguém pode imaginar - O Jogo da Imitação"

];

let cliques = 0; //variavel que conta numeros de cliques

function gerarFrases(){
    //sorteia um número entre 0 e a qtd de frases
    let indice = Math.floor(Math.random() * frases.length);

    //pega a frase escolhida
    let fraseEscolhida = frases[indice];

    //acrescenta o contador
    cliques = cliques + 1;

    //mostra a frase nova
    document.getElementById("frase").innerText = fraseEscolhida;

    //mostra o contador atualizado
    document.getElementById("contador").innerText = "Frases Geradas: " + cliques;
}