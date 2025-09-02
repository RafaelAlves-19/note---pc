
let x = 10

function mudaX(n){
    n++
    console.log("x interno:", n)
}
    
// quando o valor é passado direto, o que está sendo passado é o valor da variavel
// mudax(10)
mudaX(x)
console.log("x externo:", x)

// quando passa por array, que é um tipo de objeto, o que foi passado é uma referencia e nao o valor

let y = [10]
let z = {n: 10}

function mudaY(n){
    n.push(11)
    console.log("y interno:", n)
}

function mudaZ(obj){
    obj.n++
    console.log("z interno:", obj)
}

mudaY(y)
// mudax(10)
console.log("y externo:", y)

mudaZ(z)
console.log("z externo:", z)