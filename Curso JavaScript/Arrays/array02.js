let arr = [4, 5, 10, 20, 35, 4, 5]

// .indexOf e .lastIndexOf retornam o indice do elemento que voce procurar

// .indexOf retorna o valor do indice do primeiro elemento encontrado
console.log(arr.indexOf(5))

// .lastIndexOf retorna o valor do indice do ultimo elemento encontrado 
console.log(arr.lastIndexOf(5))

// retornam -1 quando nao encontrarem 
console.log(arr.indexOf(6))
console.log(arr.lastIndexOf(6))

// .includes retorna um boleano sendo true quando o que voce buscar estiver no array e false quando nao estiver 
console.log(arr.includes(5))
console.log(arr.includes(6))

// .find retorna o primeiro valor encontrado que satisfaça uma condição a ele estabelecida 
console.log(arr.find(function(el){
    return el > 10
}))

// .findIndex retorna o index do primeiro elemento que satisfaça essa condição 
console.log(arr.findIndex(function(el){
    return el > 10
}))