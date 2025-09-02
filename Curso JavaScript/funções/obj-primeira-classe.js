// função de callback é passar para uma função uma função como parametro

function fn(cb) {
    console.log("execultar ação de callback")
    console.log(typeof cb)
    cb()
}

function callback() {
    console.log("função passada por parametro")
}

fn(callback)

// cb é uma função passada dentro da função fn, nesse caso atribuimos a ela a função callback mas caso a gente nao atribua dará um erro 
// como corrigir isso: 

function fn(cb) {
    console.log("execultar ação de callback")
    console.log(typeof cb)
    typeof cb === "function" && cb()
}

fn(function() {
    console.log("função passada por parametro")
})

// podemos fazer a função na hora que formos precisar dela

// pode-se atribuir funções a objetos

const obj = {
    callback
}

obj.callback()

// pode-se retornar uma função como um resultado de uma função

function fn2(n1) {

    return function(n2) {
        return n1 * n2
    }
}

const função2 = fn2(10)
const mult = função2(2)
console.log(mult)

function fn3() {
    fn3.count++
    return function _fn3() {
        console.log("função retornada por parametro")
    }
}
fn3.count = 0

const função3 = fn3()
const função3a = fn3()
const função3b = fn3()
função3()
console.log(fn3.count)