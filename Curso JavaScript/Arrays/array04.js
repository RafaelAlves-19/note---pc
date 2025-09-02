let arr1 = ["a", "b", "c"]
let arr2 = arr1

// quando fazemos isso apontamos o arr1 e o arr2 para o mesmo array, se voce modificar um voce modifica os dois

arr2[arr2.length] = "novo valor"

console.log(arr1)
console.log(arr2)

// para criarmos uma novva array clone de uma ja existente usamos .concat
let arr3 = [].concat(arr1)
console.log(arr3)

// alguns testes 
arr3[arr3.length] = "ola mundo"

console.log(arr1)
console.log(arr3)