import { Funcionario } from "./Funcionario.js";

export class SuporteTecnico extends Funcionario{
    constructor(matricula, nome, salarioBase, quantidadeAtendimentos, valorPorAtendimento){
        super(matricula, nome, salarioBase)
        this.quantidadeAtendimentos = quantidadeAtendimentos,
        this.valorPorAtendimento = valorPorAtendimento
    }

    calcularSalario(){
        return this.salarioBase + (this.quantidadeAtendimentos * this.valorPorAtendimento)
    }

    mostrarDados(){
        console.log(`\n\n--- SUPORTE TECNICO ---`)
        super.mostrarDados()
        console.log(`Quantidade de atendimentos: ${this.quantidadeAtendimentos}`)
        console.log(`Valor por atendimentos: R$${this.calcularSalario().toFixed(2)}`)
    }
}