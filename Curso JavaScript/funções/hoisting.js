// as funções sao içadas para serem lidas primeiro pelo computador, nao importando se estao no final do codigo 
teste()

function teste() {
    console.log("teste")
}

// a criação das variaveis com var tem essa mesma prioridade, porém, a atribuição de valores a elas nao é feita até que passe pela linha do codigo

console.log(minhaVar)
var minhaVar = "variavel"

// por a atribuição estar após o console ela nao recebe valor, ficando undefined
// o mesmo nao funcionaria com cons ou let