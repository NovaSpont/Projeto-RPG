let salaAtual = "vila";

const mapa = {
    vila: {
        itens: ["espada"],
        nome: "Vila Inicial",
    },
    floresta: {
        itens: [],
        nome: "Floresta Negra",
        inimigo: "monstroBasico",
    },
    caverna1: {
        itens: ["pocaoVida"],
        nome: "Entrada da Caverna",
        inimigo: "monstroBasico",
    },
    caverna2: {
        itens: [],
        nome: "Base do Minotauro",
        inimigo: "monstroBoss"
    }
};

function verificarSala(local){
    let sala = mapa[salaAtual]
    console.log("Você verifica ao seu redor...")
    console.log(`Percebe que está na ${sala.nome} `)
    if (sala.inimigo) {
        let monstro = monstros[sala.inimigo]
        console.log(`Você avistou um ${monstro.nome}, ele está preparado para te atacar!`)
        monstroAtual = {...monstros[sala.inimigo]};
    }
    else {
        console.log("Nada é avistado, você pode continuar seu caminho tranquilamente")
    }
};
module.exports = {mapa, verificarSala};
