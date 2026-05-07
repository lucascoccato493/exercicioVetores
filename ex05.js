const valor = [12, 21, 28, 31, 15]

let maior = valor[0]

for (let cont = 0; cont < valor.length; cont++) {
    if(valor[cont] > maior){
        maior = valor[cont]
    }
}

console.log(maior)