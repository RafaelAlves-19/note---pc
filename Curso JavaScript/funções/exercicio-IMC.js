// minha primeira tentativa 

function imc(peso, altura) {
    if (typeof peso !== "number") {
        return console.log("only numbers!")
    }
    
    if (typeof altura !== "number") {
        return console.log("only numbers!")
    }

    valorImc = peso / (altura ** 2)

    if (valorImc < 16) {
        console.log("rapaz, tem que ver isso aí...")
    }

    if (valorImc >= 16 && valorImc < 17) {
        console.log("está muito abaixo do peso")
    }

    if (valorImc >= 17 && valorImc < 18.5) {
        console.log("está abaixo do peso")
    }

    if (valorImc >= 18.5 && valorImc < 25) {
        console.log("está no peso normal")
    }

    if (valorImc >= 25 && valorImc < 30) {
        console.log("está acima do peso")
    }

    if (valorImc >= 30 && valorImc < 35) {
        console.log("obesidade grau I")
    }

    if (valorImc >= 35 && valorImc <= 40) {
        console.log("obesidade grau II")
    }

    if (valorImc > 40) {
        console.log("obesidade grau III")
    }

    return valorImc
}

console.log(imc(75, 1.77))

console.log("")

// resolução do cruso

function calcularIMC(peso, altura) {
    if (peso === undefined || altura === undefined) {
        throw Error("need two parameters: weight and height")
    }

    return peso / (altura * altura)
}

function classificaIMC(IMC) {
    if (IMC <= 16.9) {
        return 'muito abaixo do peso'
    } else if (IMC <= 18.4) {
        return 'abaixo do peso'
    } else if (IMC <= 24.9) {
        return 'peso ideial'
    } else if (IMC <= 29.9) {
        return 'acima do peso'
    } else if (IMC <= 34.9) {
        return 'obesidade I'       
    } else if (IMC <= 40) {
        return 'obesidade II'
    } else {
        return 'obesidade III'
    }
}

let IMC = calcularIMC(80, 1.65)
console.log(IMC)
console.log(classificaIMC(IMC))

console.log("")

// modificações extras - curso 

function calcularIMC2(peso, altura, callback) {
    if (peso === undefined || altura === undefined) {
        throw Error("need two parameters: weight and height")
    }

    let IMC2 = peso / (altura * altura)

    if (typeof callback === "function") {
        return callback(IMC2)
    }

    return IMC2
}

function classificaIMC2(IMC2) {
    if (IMC2 <= 16.9) {
        return 'muito abaixo do peso'
    } else if (IMC2 <= 18.4) {
        return 'abaixo do peso'
    } else if (IMC2 <= 24.9) {
        return 'peso ideial'
    } else if (IMC2 <= 29.9) {
        return 'acima do peso'
    } else if (IMC2 <= 34.9) {
        return 'obesidade I'       
    } else if (IMC2 <= 40) {
        return 'obesidade II'
    } else {
        return 'obesidade III'
    }
}

let IMC2 = calcularIMC2(60, 1.65)
let imc2 = calcularIMC2(60, 1.65, classificaIMC2)

console.log(IMC2)
console.log(imc2)