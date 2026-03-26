const personagem = {
    nome: "Heroi",
    vida: 20,
    inventario: [],
};

function mover(novoLocal) {
    if (salaAtual == "vila") {
        salaAtual = "floresta"
        console.log("Você caminha até o proximo destino...")
    }
     else if (salaAtual == "floresta") {
        salaAtual = "caverna1"
        console.log("Você caminha até o proximo destino...")
    }
     else if (salaAtual == "caverna1") {
        salaAtual = "caverna2"
        console.log("Você caminha até o proximo destino...")
    }
    else {
        console.log("Você zegou o game, parabéns!")
    }
};


function pegar(pegarItem) {
    let sala = mapa[salaAtual]
    if (sala.itens.length == 0) {
        console.log("Não tem nada para pegar aqui.");
    }
    else {
        let itemColetado = sala.itens.pop();
        personagem.inventario.push(itemColetado);
        console.log(`Achei uma ${itemColetado}, pegarei para mim!`);
    }
};
module.exports = {personagem, mover, pegar};
