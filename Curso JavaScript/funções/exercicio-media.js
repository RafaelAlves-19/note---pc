// minha primeira tentativa

// function media() {
//     let total = 0

//     for (let i = 0; i < arguments.length; i++){
//         total += arguments[i]
//         console.log(total)
//     }

//     console.log(total, "/", arguments.length, ":")
//     total = total / arguments.length
//     return total
// }

// console.log(media(10, 54, 28, 14, 19, 28))

// resolução do curso

// (function() {
//     function calcularMedia(){
//         let total = 0; 
//         let qtd = arguments.length
//         for (let i = 0; i < qtd; i++) {
//             if (typeof arguments[i] !== "number") {
//                 throw Error("only numbers")                
//             }
//             total += arguments[i]
//         }
//         return (total / qtd) || 0
//     }

//     let media = calcularMedia(5, 25, 50, 40)
//     console.log(media)
// }) ()

// tentando de novo

function media() {
    let total = 0
    let qtd = arguments.length
    // transformar o length em uma variavel simplifica muito

    for (let i = 0; i < qtd; i++){
        if (typeof arguments[i] !== "number") {
            return console.log("only numbers!")
        }
        // nao soube fazer esse if antes de ver a resolução do exercicio
        total += arguments[i]
    }

    console.log(total, "/", qtd, ":")
    total = (total / qtd) || 0
    // esse || 0 é para caso nao se digite nenhum numero o total ser 0 e nao NaN
    return total
}

console.log(media(10, 54, 28, 14, 19, 28))