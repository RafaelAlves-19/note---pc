// principais: strings, number, boolean
// outros: undefined, null, symbol (ES2015)


// STRING

// nomes de veriaveis nao podem ter caracteres especiais (exceto _ e $)
// nomes de veriaveis nao podem ser iniciados com numero
// letras maiusculas e minusculas diferenciam variaveis
// usa-se aspas simples quando quer usar aspas na string

let MinhaVar = "minha variavel com aspas duplas";
let minhavar = 'minha "variavel" com aspas simples';

console.log(MinhaVar);
console.log(minhavar);

// podemos ainda usar `` para criar uma string 

let minhavar2 = `minha variavel com template literal`;
console.log(minhavar2);

// contatenação de variaveis 
let idade = 40;
let msg = "eu possuo " + idade + " anos";
// os espaços depois e antes do texto que antecedem e que vem após a concatenação, respectivamente, servem para o texto nao ficar todo junto
console.log(msg);

// pode ser feito usando `` da seguinte maneira:
// esse jeito é melhor para quando usamos muitas concatenações
let msg2 = `eu possuo ${idade} anos`;
console.log(msg2);

// conferindo o tipo da veriavel:
console.log(typeof msg, typeof idade);

// podemos passar varias coisas em um console log
console.log(typeof MinhaVar, typeof minhavar, typeof minhavar2, " -- ", 20);

console.log("");
// deixa uma linha em branco no console


// NUMBER
// podem ser inteiros ou flutuantes (com decimais)

const n1 = 10;
const n2 = 2.5;

console.log(`o tipo de n1 é ${typeof n1} e seu valor é ${n1}`);
console.log(`o tipo de n2 é ${typeof n2} e seu valor é ${n2}`);

// independentemente de ser inteiro ou float o seu tipo será number

console.log("");


// BOOLEAN

// possui apenas dois tipos: true ou false 

const isValid = true;
console.log(`isValid: ${isValid}`);

console.log("");


// UNDEFINED E NULL

// undefined é uma variavel que foi criada mas nao etm valor atribuido
let varteste;
console.log(varteste);
console.log(typeof varteste);
// seu valor e tipo serão undefined

varteste = 10;
console.log(typeof varteste, varteste);

// quando voce quer criar uma variavel e nao atribuir um valor a ela voce usa o null

let varteste2 = null
console.log(typeof varteste2, varteste2);
// uma variavel criada com o valor null tem como tipo object