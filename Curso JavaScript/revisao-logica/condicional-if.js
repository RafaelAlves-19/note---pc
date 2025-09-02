// if e else

// if -> se
// else -> se nao

/*
estrutura:

if(){
} else {
}

*/
let idade = 27
let autorizaçao = false
let temPassaporte = true
const podeViajar = (idade >= 18 || autorizaçao) && temPassaporte

console.log(`pode viajar: ${podeViajar}`)
console.log("")

if(idade >= 18){
    console.log("É maior de idade")
} else {
    console.log("É menor de 18 anos")
}

// a exclamação nega:

if (!temPassaporte) {
    console.log("Não possui passaporte")
} else {
    console.log("Possui passaporte")
}

if (!temPassaporte) {
    console.log("Não tem passaporte")
} else {
    if (idade >= 18) {
        console.log("É maior de idade, pode viajar")
    } else {
        console.log("Opa!! É menor de idade")
    }
}

console.log("")

let n1 = 6
let n2 = 8
let media = (n1 + n2) / 2
console.log(`media: ${media}`)

// nota 1 ou nota 2 = 0 -> reprovado
// media < 7 -> reprovado

if(n1 === 0 || n2 === 0){
    console.log("Reprovado")
} else if(media < 7){
    console.log("Reprovado, mas ainda há tempo de correr atras")
} else{
    console.log("Aprovado")
}

console.log("")

// else if ()
// um se no se não, uma segunda condição

// OPERADOR TERNÁRIO 

let idade2 = 25

let msgMaiorIdade = ""

if (idade2 >= 18) {
    msgMaiorIdade = "É maior de idade"
} else {
    msgMaiorIdade = "É menor de 18 anos"
}

console.log(msgMaiorIdade)

// um codigo muito extenso apenas para atribuir a uma variavel um valor 
// versão mais simples:

let msgMaiorIdade2 = (idade2 >= 18) ? "É maior de idade" : "É menor de 18 anos" 
console.log(!idade2)

// ? + :
// se o valor do que antecede a interrogação for true: atribui o primeiro valor
// se o valor do que antecede a interrogação for false: atribui o segundo valor