// OPERADORES ARITMÉTICOS

// + adição 
// - subtração 
// * multiplicação 
// / divisão  
// % resto da divisão do primeiro pelo segundo termo
// ** potencia

let n1= 10
let n2= 5

console.log(n1 + n2)
console.log(n1 - n2)
console.log(n1 * n2)
console.log(n1 / n2)
console.log(n1 % n2)
console.log(n1 ** n2)

// usa-se o resto da divisão ( % ) para conferir se um numero é imapar ou par
console.log(4 % 2)
console.log(5 % 2)
// se restar 0 o numero que resultou da divisão por 2 é sinal que o resultado é par, se restar 1 é impar

// usa-se também para saber se numeros sao multiplos de 3
console.log(9 % 3)
console.log(10 % 3)
// se restar 0 é que o numero é multiplo de 3

// quando usar mais que um operador usar parenteses para dar preferencia
let media = (n1 + n2) / 2
console.log(`media: ${media}`)

console.log((3 * 2) ** 2)

console.log("")

// OPERADORES DE ATRIBUIÇÃO

// = 
// += 
// -= 
// *= 
// /= 
// %= 
// **=

let n3 = 20
// aqui está sendo atribuido ao n3 o valor 20

// se voce colocar o operador aritimetico antes do = voce simplifica o codigo

n3 = n3 + 15
n3 += 15

n3 = n3 - 15
n3 -= 15

n3 = n3 * 15
n3 *= 15

n3 = n3 / 15
n3 /= 15

n3 = n3 % 15
n3 %= 15

n3 = n3 ** 15 
n3 **= 15

// OPERADORES DE INCREMENTO E DECREMENTO

// ++ -> adiciona 1 
// -- -> tira 1

// i = 0
// i++ = 1
// i-- = -1

// dentro do console.log:
// antes da variavel ele faz o cauculo e ja imprime 
// depois da variavel ele imprime ela como estava e faz o cauculo depois, aparecendo caso imprima depois

/*
console.log(i++) = 0
console.log(i)   = 1

console.log(++i) = 1
console.log(i)   = 1

console.log(i--) = 0
console.log(i)   = -1

console.log(--i) = -1
console.log(i)   = -1
*/

//OPERADORES DE COMPARAÇÃO

// retornal boolean (true or false)

// > maior que 
// < menor que 
// >= maior igual que 
// <= menor igual que 

// == igualdade de valor 
// === igualdade de valor e tipo

// != valores diferentes
// !== valores e tipos diferentes 

let a1= 10
let a2= 5
let a3= 20
let a4 = "10"

console.log(a1 == a4)
console.log(a1 == 10)
console.log(n1 === a4)
console.log("")

console.log(a1 != a4)
console.log(a1 != 10)
console.log(a1 !== a4)
console.log("")

console.log(a2 > a1)
console.log(a2 < a1)
console.log("")

console.log(a1 > 10)
console.log(a1 >= 10)
console.log("")

//OPERADORES LÓGICOS

// servem para verificar

// && -> and (e)
// || -> or (ou)

// ! -> negação 
// quando for true sua negação é false e quando for false a negação é true 

/*
exemplo: 

para uma pessoa viajar para o exterior ela precisa: 
ter pelo menos 18 anos 
OU 
ter autorização dos pais 
E 
precisa ter passaporte
*/

let idade = 21
let autorizaçao = false
let temPassaporte = false
const podeViajar = (idade >= 18 || autorizaçao) && temPassaporte

// && tem prioridadade na leitura do codigo, sendo execultada primeiro 
// deve-se usar parenteses para dar preferencia ao ||

console.log(`pode viajar: ${podeViajar}`)

console.log("")

// PRECEDÊNCIA DE OPERADORES

// * e / assim como na matematica tem prioridade 

let m1 = 6
let m2 = 8

let media1 = m1 + m2 / 2
console.log(`media: ${media1} (errado)`)

// usa-se parentesses para resolver problemas de leitura fora da ordem desejada 

let media2 = (m1 + m2) / 2
console.log(`media: ${media2}`)

console.log("")

// a potencia tem prioridade maior que a divisão e multiplicação

let m3 = 2
let m4 = 3

console.log(`potenciação: ${m3 * m4 ** 2} (a potencia está sendo resolviad primeiro)`)

// para resolver esse problema usa-se parentesses tambem 

console.log(`potenciação: ${(m3 * m4) ** 2}`)