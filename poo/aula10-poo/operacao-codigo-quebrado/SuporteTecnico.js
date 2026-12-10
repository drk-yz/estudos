import { Instrutor } from "./Instrutor.js"; 
 
export class SuporteTecnico extends Instrutor { 
    constructor(matricula, nome, salarioBase, quantidadeAtendimentos, valorPorAtendimento) { 
        super(matricula, nome, salarioBase); 
        this.quantidadeAtendimentos = quantidadeAtendimentos; 
        this.valorPorAtendimento = valorPorAtendimento; 
    } 
 
    calcularPagamento() { 
        return this.salarioBase + (this.quantidadeAtendimentos * this.valorPorAtendimento); 
    } 
 
    mostrarDados() {
        console.log("\n--- SUPORTE TECNICO ---")
        super.mostrarDados()
        console.log(`Quantidade de atendimentos: ${this.quantidadeAtendimentos}`)
        console.log(`Valor por atendimento: R$${this.valorPorAtendimento.toFixed(2)}`)
    } 
} 