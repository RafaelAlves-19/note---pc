function teste(cb) {
    console.log("função teste")

    cb()
}

// podemos atribuir uma função criando ela na hora de chamar

teste(function () {
    console.log("função anonima de callback")
})

console.log("")

// caso queira chamar uma função ja existente chamamos ela sem os parenteses 

function fn () {
    console.log("função anonima de callback")
}

teste(fn)

console.log("")

// usando expressao de função

const teste2 = function (cb) {
    console.log("função teste")
    console.log(cb)
    if (typeof cb === "function") {
        cb(30)
    }
}

const fn2 = function (param) {
    console.log("função expres de callback")
    console.log(param)
}

// funções expressas podem receber parametros 
// quando chamamos ela em outra função temos que passar o parametro
// dentro de fn está armazenada a função em si e nao o retorno dela

teste2(fn2)

console.log("")

teste2()