// ...
// serve pra quebrar a array em objetos 

const arr = [1, 2, 3]
const arr2 = [4, 5, 6]

function sum() {
    console.log(arguments)
    console.log(arguments.length)
}

sum(arr) // esta passando apenas um argumento, a arry
sum([1, 2, 3])

sum(...arr) // quebra a array e passa os tres argumentos 
sum(...[1, 2, 3])

// const arr3 = arr.push(arr2) == [1, 2, 3, [4, 5, 6]]
// está passando a array como quarto elemento para a array arr

arr.push(...arr2)
console.log(arr)