// criar um array com numeros randomicos nao repetidos 
function generateRandomInteger(max) {
    return parseInt(Math.random() * max)
}

let arr = []
let i = 0

while (arr.length <= 20) {
    i++
    let rNumber = generateRandomInteger(30)
    // console.log(rNumber)

    if (arr.indexOf(rNumber) < 0) {
        arr.push(rNumber)
    } else {
        console.log(rNumber, "ja existe no array")
    }
}

console.log(arr)
console.log("o loop foi execultado ", i, " vezes")