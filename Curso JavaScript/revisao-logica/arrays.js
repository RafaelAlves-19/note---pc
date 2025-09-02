// arrays sao como listas, um conjunto de dados 

// SINTAXE FORMAL DE CRIAR ARRAY:

const arr = new Array ()

// arrays sao do tipo objeto 
console.log(typeof arr)
console.log("")

console.log(arr)
// um array vazio -> []

// voce adiciona valores aos arrays, começando a contagem do indice 0
arr[0] = 1
arr[1] = 2
arr[2] = 3
arr[3] = 4

console.log(arr)
console.log("")

// um array pode contar objetos de varios tipos, e arrays

const arr2 = new Array (true, "Rafael", 18, new Array(2, 4, 10))
// dessa maneira cria-se um array ja atribuindo valores 

console.log(arr2)

// para acessar cada valor estabelecido em uma array usamos o indice
// !! COMEÇA EM 0 !!
console.log(arr2[3])

// caso voce queira um indice de uma array dentro de um array:
console.log(arr2[3][2])

console.log("")

// LENGTH

// lenght mostra quantos elementos tem em um array
console.log(arr2.length)

console.log("")

// SINTAXE LITERAL PARA CRIAR UM ARRAY:

const arr3 = [1, 2, [2, 4, 6], 4]

// formas adicionar um novo valor a array: 

arr3[4] = 5
// voce pode atribuir um valor ao que seria o proximo indice do array 

arr3[arr3.length] = 6
// voce pode atribuir usando length caso nao saiba o valor do proximo indice do array 

arr3.push(7)
// push adiciona ao fim do array

arr3.push(8, 9, 10)

console.log(arr3)
console.log("")

// podemos usar variaveis pra acessar arrays
let n = 2
console.log(arr3[n])
console.log(arr3[n][n])