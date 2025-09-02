let n = 0

if (n === 0) {
    n = 10
}

console.log(n)

// curto circuito: 

n = 0

n = n || 10

console.log(n)

// como o n é 0 ele é avaliado como falso, recebendo o segundo valor (10) que é avaliado como truthy
// funciona apenas se for 0, pois caso tivesse um valor nao seria falsy e receberia o valor dele mesmo 

console.log("")

let isValid = false

if(isValid){
    console.log("é valido")
} else {
    console.log("não é valido")
}

isValid && console.log("é valido")
// caso o isValid seja truthy ele execulta o console.log("é valido")
// caso o isValid seja falsy nao chega nem a ler o segundo termo, assim nao imprimindo o "é valido"

isValid || console.log("não é valido")
// caso o isValid seja true ele nao chega nem a ler o segundo termo, assim nao imprimindo o "não é valido"
// caso o isValid seja falsy ele irá para o segundo termo, assim imprimindo o "não é valido"

// com && imprimirá apenas quando for true e com || irá imprimior apenas quando for false