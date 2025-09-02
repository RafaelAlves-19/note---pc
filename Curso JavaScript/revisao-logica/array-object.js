const pessoas = [ {
        nome : "Daniel", 
        idade : 40
    }, {
        nome : "Rafael", 
        idade : 18
    }, {
        nome : "Felipe", 
        idade : 7
    }
]

for (let i = 0; i < pessoas.length; i++) {
    console.log(`${pessoas[i].nome} tem ${pessoas[i].idade} anos `)
}