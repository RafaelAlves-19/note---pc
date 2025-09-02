const nomes = ["Felipe", "Rafael", "Line"]
const idades = [7, 18, 40]

console.log(nomes[0], idades[0])
// metodo facilmente quebravel com a adição de algum valor a um dos arrays 

console.log("")

// SINTAXE FORMAL:

const pessoa = new Object()

console.log(pessoa)
// um objeto vazio -> {}

// atribuindo valores:
pessoa.nome = "Rafael"
pessoa.idade = 18

console.log(pessoa)
console.log(pessoa.nome)
console.log(pessoa.idade)

console.log("")

// SINTAXE LITERAL:

const pessoas = {
    nome: "Line",
    idade: 40
}
// nao esquecer a virgula!!!

console.log(pessoas)
console.log(pessoas.nome)
console.log(pessoas.idade)