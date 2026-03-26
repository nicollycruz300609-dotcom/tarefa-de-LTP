export default class Investimento{

    capital
    taxa 

    constructor(capital1, taxa1){
        this.capital =capital1;
        this.taxa= taxa1;
    }
  

    calcularJuros(anos){
        return this.capital * this.taxa * anos;
     }

}