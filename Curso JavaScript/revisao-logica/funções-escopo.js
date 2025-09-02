let n = "original"

console.log("valor de n antes: " + n)

function mostraN(){
    n = "modificado"
    // estamos alterando o valor de n e isso faz o valor dele no escopo global se alterar
}

mostraN()
console.log("valor de n depois: " + n)
// funções alteram o valor de uma variavel global

console.log("")

n = "global"

function mostraN1(){
    let n = "local"
    // criamos uma variavel n dentro da função, nao estamos atribuindo um valor ao n criado antes
    // se nao tivesse o let estariamos alterando o valor de n e isso faria o valor dele global se alterar
    console.log(n)
}

mostraN1()
// ao chamar a função o n terá o valor que atribuimos a ele la dentro

console.log(n)
// mas ao checar o valor de n fora da função ele será o que foi estabelecido quando criamos a variavel

console.log("")

function mostraN2(){
    let n1 = "n1 local"
    // variaveis criadas dentro de funções so podem ser chamadas dentro de funções 
    
    if (true){
        let n1 = "n1 dentro do if com let"
        // let e const geram escopo de bloco
        var n2 = "n2 dentro do if com var"
        // var gera um escopo de função

        console.log("n1 dentro do if: " + n1)
        console.log("n2 dentro do if: " + n2)
    }
    
    console.log("n1 fora do if: " + n1)
    // o valor de n1 aqui será o que esta fora do bloco if por conta de ter usado let
    
    console.log("n2 fora do if: " + n2)
    // o valor de n2 aqui será o que foi estabelecido no bloco if pois foi criada com var
}

mostraN2()
// aqui fora nao existe n1 nem n2 pois foram criados dentro da função

console.log("")

function fnExt(){
    
    let n = "n local na função ext"
    
    function fnInt(){
        let n = "n local na função int"
        // let tem escopo de bloco, esse valor será estabelecido apenas dentro dessa função
        console.log(n)
        // aqui terá o valor estabelecido nessa função
    }
    
    fnInt()
    // essa função so existe dentro da função FnExt()
    // função dentro de função so pode ser chamada dentro da função em que foi criada
    
    console.log(n)
    // aqui terá o valor estabelecido antes da função interna
}

fnExt()