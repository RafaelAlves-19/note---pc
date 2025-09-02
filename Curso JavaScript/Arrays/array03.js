let arr1 = [1, 2, 3]
let arr2 = [5, 6, 7]

// .toString mostra uma representação em string da array
console.log(arr1.toString())
console.log(typeof arr1.toString())

// .join tambem retorna uma string mas ele pode receber um parametro opcional, o caracter ultilizado pra separar os elementos
console.log(arr1.join(" - "))
// deve ser passado entre aspas 
console.log(typeof arr1.join())

// .concat serve para juntar arrays 
let arr3 = arr1.concat(arr2)
console.log(arr1)
console.log(arr2)
console.log(arr3)

// pode adicionar novos elementos que nao estejam em nenhum dos arrays 
let arr4 = arr1.concat(4, arr2, 8, 9, 10)
console.log(arr4)