import { Funcionario } from "./Funcionario.js";

export class Administrativo extends Funcionario{
    constructor(matricula, nome, salarioBase, gratificacao){
        super(matricula, nome, salarioBase)
        this.gratificacao = gratificacao
    }

    calcularSalario(){
        return this.salarioBase + this.gratificacao
    }

    mostrarDados(){
        console.log(`\n\n--- ADMINISTRATIVO ---`)
        super.mostrarDados()
        console.log(`Gratificação: R$${this.gratificacao.toFixed(2)}`)
    }
}