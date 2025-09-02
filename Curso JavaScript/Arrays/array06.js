let arr = [1, 2, 3]

// .reverse inverte a ordem do array de traz pra frente, ALTERA A ARRAY ORIGINAL
console.log(arr.reverse())
console.log(arr)

// .reduce faz uma interação em cada um dos elementos da array, retorna um unico valor
// parametros que recebe: 
// acumulador, atual, i (indice) e _arr (array original)

// exemplo: somar todos os elementos da array

let arr1 = [1, 2, 3, 4]

let j = 0

let soma = arr1.reduce(function(acumulador, atual, i, _arr) {
    console.log("i: ", i)
    console.log("j: ", j++)
    console.log("acumulador: ", acumulador, "atual: ", atual)
    return acumulador + atual
}, 0)
// aqui no final, apos a função podemos passar um outro parametro, o valor inicial para acumulador

console.log(soma)
console.log(arr1)

// exemplo 2: lista de nomes 
const nomes = ["Rafael", "Felipe", "Catarina", "Carlos"]
let nomesPorOrdem = nomes.reduce(function(nomes, nomeAtual){
    let primeiraLetra = nomeAtual[0]
    if (nomes[primeiraLetra]) {
        nomes[primeiraLetra]++
    } else {
        nomes[primeiraLetra] = 1
    }
    return nomes
}, {})
// aqui no final colocamos o valor para nomes, o tipo de dado que queremos receber, nesse caso, objeto

console.log(nomesPorOrdem)