// a tipagem dinamica é a capacidade do javascript armasenar tipos diferentes em uma mesma variavel
// nao é preciso informar o tipo de dado que a variavel armazenará 

let x = 10
x = "uma string"
console.log(x)

// usamos aspas simples ( '' ) para poder usar aspas duplas ( "" ) dentro de strings

let msg = 'a let msg recebe "uma string"'
console.log(msg)

function teste() {
    console.log(this)
}
const teste2 = () => {
    console.log("teste 2")
    console.log(this)
}
teste()

const obj = {
    n: 0,
    teste,
    teste2
}
obj.teste2()