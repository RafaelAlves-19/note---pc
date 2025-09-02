// Conversão de String para Numero

// parseInt, parseFloat, Number()

let n1 = 10;
let n2 = "2";

console.log(n1, typeof n1);
console.log(n2, typeof n2);

// o computador transforma o "2" em number para multiplicar, porém ele continua sendo do tipo string

console.log(n1 * n2, typeof n1, typeof n2);
console.log(n1 / n2, typeof n1, typeof n2);
console.log(n1 - n2, typeof n1, typeof n2);

// caso seja uma soma, o computador nao irá transformar em number, ele vai concatenar o number com a string
console.log(n1 + n2, typeof n1, typeof n2);

console.log("");


// parseInt
// transforma uma string em number
n2 = parseInt(n2);
console.log(n2, typeof n2);
console.log(n1 + n2, typeof n1, typeof n2);

// serve também para transformar um numero com decimais em numero inteiro
// ele nao aproxima para o numero inteiro mais proximo, ele ignora os decimais 
let n3 = "10.9999";
console.log(n3, typeof n3);
n3 = parseInt(n3);
console.log(n3, typeof n3);

console.log("");


// parseFloat
// usado caso queira manter os decimais na conversão de string para number
let n4 = "5.4321";
console.log(n4, typeof n4);
n4 = parseFloat(n4);
console.log(n4, typeof n4);

console.log("");


// Number()
// o parseInt descarta letras se estiverem acompanhando o numero na string
let n5 = "15asdas";
console.log(n5, typeof n5);
n5 = parseInt(n5);
console.log(n5, typeof n5);

// se após as letras tivesse numeros eles também seriam descartados 

let n6 = "16asdas2345";
console.log(n6, typeof n6);
n6 = parseInt(n6);
console.log(n6, typeof n6);

// se tiver uma letra antes do numero ele nao consegue converter
let n7 = "a17";
console.log(n7, typeof n7);
n7 = parseInt(n7);
console.log(n7, typeof n7);

// Number() nao converte para number se tiver algum caracter além de numero na string
let n8 = "18";
n8 = Number(n8);
console.log(n8, typeof n8);

let n9 = "asd18";
n8 = Number(n9);
console.log(n9, typeof n9);

let n10 = "18asd9";
n8 = Number(n10);
console.log(n10, typeof n10);

console.log("");


// NaN

// obtemos Not A Number quando tentamos fazer cauculos usando string

let n11 = "oi";
let n12 = 12 ;
console.log(n11 * n12, typeof n11, typeof n12);

console.log("")

// Conversão de Numero para String

// podemos apenas concatena-lo com um conjunto de aspas vazio 

let s1 = 10 
s1 = s1 + ""
console.log(s1, typeof s1)

// metodo expecifico para converção em String

let s2 = 15
s2 = s2.toString()
console.log(s2, typeof s2)

// se nao passar nada nos parenteses ele se converterá para a base decimais 
// decimais = 0 -> 9 (0, 1, 2, 3, 4, 5, 6, 7, 8, 9)

// podemos passar o numero 16 entre os parenteses para que converta-se para a base hexadecimal
// hexadecimais = 0 -> f   (0, 1, 2, 3, 4, 5, 6, 7, 8, 9, a, b, c, d, e, f)

let s3 = 12
s3 = s3.toString(16)
console.log(s3, typeof s3)

// podemos passar o numero 2 entre os parenteses para que converta-se para a base binaria

let s4 = 12
s4 = s4.toString(2)
console.log(s4, typeof s4)