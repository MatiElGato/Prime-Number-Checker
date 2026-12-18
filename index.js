const { __esModule } = require("@babel/generator")

function isPrime(numero){
    const input = numero
    //definimos que 1 no es primo y cualquier decimal tampoco lo es por tanto:
    if(!Number.isInteger(input)){
        return false
    }
    if(input <= 1){
        return false
    }
    if(input === 2){
        return true
    }
    for(let i = 2; i < input; i++){
        if(input%i === 0){
            return false
        }
        
    }
    return true
}

module.exports={
    isPrime,
};