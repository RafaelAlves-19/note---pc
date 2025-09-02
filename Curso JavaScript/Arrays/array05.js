let arr = [1, 3, 5, 7, 9]

// . push serve para acresentar elementos no final de uma array
arr.push(11, 13, true, "ola mundo")
console.log(arr)

// .pop retira o ultimo elemento de uma array e retorna ele, ALTERA A ARRAY ORIGINAL
let ultimoItem = arr.pop()

console.log(ultimoItem)
console.log(arr)

// .shift retira o primeiro elemento de uma array e retorna ele, ALTERA A ARRAY ORIGINAL
let primeiroItem = arr.shift()

console.log(primeiroItem)
console.log(arr)

// .unshift serve para adicionar elementos no inicio de uma array
arr.unshift("minecraft", false, 1, 2)
console.log(arr)

// .slice serve para recortar um pedaço da array
// passamos os indices que desejamos como inicio e fim do corte, começando no primeiro e terminando antes do ultimo
// caso nao passe o valor do final do corte ele pega do inicio passado ao fim da array
let arr2 = arr.slice(2, 5)
console.log(arr2)

// .splice serve para adicionar e remover elementos de qualquer possição no array, ALTERA O ARRAY ORIGINAL
// o primeiro valor que passamos é indice a partir de onde desejamos remover
// o segundo é o numero de elementos que desejamos remover
// do terceiro em diante colocamos o que desejamos adicionar 
// o que retorna de .splice sao os elementos removidos 
let arr3 = arr.splice(2, 5, "roblox", 8)

console.log(arr)
console.log(arr3)