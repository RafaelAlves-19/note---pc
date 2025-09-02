const pessoa = {
    nome: "Maria",
    idade: 8,
    email: "mariazinha.roblox@crazy.com"
}

console.log(pessoa)

for (let prop in pessoa) {
    // console.log(prop) 
    // // é cada propriedade do objeto
    
    // console.log(pessoa[prop]) 
    // // é o valor de cada propriedade 

    console.log(`${prop}: ${pessoa[prop]}`)
}