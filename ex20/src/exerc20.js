export default class Pessoa{
    Nome;
    idade;


constructor(Nome1 , idade1){
    this.Nome = Nome1;
    this.idade = idade1;
}

IdadeEmDias(){
    return this.idade*365;
    
}
}