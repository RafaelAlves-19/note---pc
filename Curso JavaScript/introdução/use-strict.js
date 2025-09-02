// "use strict"
// o use strict deve ser usado no começo do codigo, antes de qualquer coisa, ele deixa o js mais seguro
// o use strict imposibilita a manipulação de variavel sem declara-la

y = 10

function foo() {
    "use strict"
    let x = 20
}
// usando o use strict dentro da função ela anula a possibilidade de usar o x sem declara-lo
// como a variavel foi declarada dentro da funçao ela passa a ser de escopo da função, nao podendo ser chamada fora dela

foo()
console.log(y)

// function dobrar(n1, n1) {
//     "use strict"
//     return n1 * n1}
// sem o use strict voce poderia criar uma função com dois parametros iguais

// console.log(dobrar(5, 5))

function Teste() {
    console.log(this)
    this.a = "a"
}
Teste()