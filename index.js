// é necessário calcular a quantidade de vitórias e derrotas de jogador
function calcularRank(vitorias, derrotas) {
    let saldo = vitorias - derrotas
    let nivel = ""

    if (vitorias <= 10) {
        nivel = "Ferro"
    } 
    
    else if (vitorias <= 20) {
        nivel = "Bronze"
    } 
    
    else if (vitorias <= 50) {
        nivel = "Prata"
    } 
    
    else if (vitorias <= 80) {
        nivel = "Ouro"
    } 
    
    else if (vitorias <= 90) {
        nivel = "Diamante"
    } 
    
    else if (vitorias <= 100) {
        nivel = "Lendário"
    } 
    
    else {
        nivel = "Imortal"
    }

    return { saldo, nivel }
}

let jogador = [
    { vitorias: 5, derrotas: 2 },
    { vitorias: 25, derrotas: 10 },
    { vitorias: 105, derrotas: 20 }
]

for (let i = 0; i < jogador.length; i++) {
    let resultado = calcularRank(jogadore[i].vitorias, jogadore[i].derrotas)

    console.log(`O Herói tem de saldo de ${resultado.saldo} está no nível de ${resultado.nivel}`)
}