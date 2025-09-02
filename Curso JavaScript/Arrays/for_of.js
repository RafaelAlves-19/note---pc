const arr = [1, 2, 3]
const obj = {
    nome : "Maria", 
    idade : "28", 
    email : "maria@server.com"
}

// o loop for in serve para percorrer objetos

for (let prop in obj) {
    console.log(prop)
    console.log(obj[prop])
}

// o loop for of percorre pelos valores da array

for (n of arr) {
    console.log(n)
}