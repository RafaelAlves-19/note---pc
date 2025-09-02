const arr = [1, 5, 10, "ola", true]

// .every e .some retornam boleanos

let soNumerosEvery = arr.every(function(el) {
    return typeof el === "number"
})
// .every retorna true caso todos os valores retornem true

let soNumerosSome = arr.some(function(el) {
    return typeof el === "number"
})
// .some retorna true se pelo menos um dos valores retornar true

console.log(soNumerosEvery)
console.log(soNumerosSome)

// .filter filtra uma array
// nao altera a array original, ele retorna uma nova array
// a função dentro do filter pode receber elementro, indice ou array

let arr1 = arr.filter(function (el, i, _arr) {
    return typeof el === "number"
})

console.log(arr) // array original
console.log(arr1) // nova array filtrada 

// o .forEach nao retorna algo, retorna undefined
// a função dentro do forEach tambem pode receber elementro, indice e array
arr.forEach(function (el, i, _arr) {
    console.log(el, i)
})

// o .map retorna ua nova array com os dados transformados 
// a função dentro do map tambem pode receber elementro, indice e array
let arr2 = arr1.map(function(el, i, _arr) {
    return el * el
})

console.log(arr2)