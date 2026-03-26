let monstroAtual = null;

function atacar(calculoDano) {
    let sala = mapa[salaAtual];
    let danoPersonagem = 1;
    if (personagem.inventario.includes("espada")) {
        danoPersonagem = 5;
    }
    if (!sala.inimigo) {
        console.log("Não tem nada para atacar");
    }
    else {
        console.log(`Você ataca o ${monstroAtual.nome} a sua frente, tira ${danoPersonagem} de vida dele`);
        monstroAtual.vida = monstroAtual.vida - danoPersonagem;
        if (monstroAtual.vida > 0) {
            console.log(`O ${monstroAtual.nome} ainda possui ${monstroAtual.vida} de vida`);
            console.log(`O ${monstroAtual.nome} te ataca, tirando ${monstroAtual.dano} de sua vida`);
            personagem.vida = personagem.vida - monstroAtual.dano;
            if (personagem.vida > 0) {
                console.log(`Você resistiu, ainda tem ${personagem.vida} de vida`);
            }
            else {
                console.log("Tu morreu Broder, tenta de novo!");
            }
        }
        else {
        console.log(`O ${monstroAtual.nome} foi derrotado, parabéns`);
        sala.inimigo = null;
        }
    }
};
module.exports = {atacar};
