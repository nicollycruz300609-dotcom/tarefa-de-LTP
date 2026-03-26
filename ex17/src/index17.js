import Investimento from './exerc17.js'


const investimento = new Investimento(1000 , 0.10);
const juros= investimento.calcularJuros(2);

console.log("juros em 2 anos :" , juros);