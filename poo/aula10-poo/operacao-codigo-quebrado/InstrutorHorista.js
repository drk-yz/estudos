import { Instrutor } from "./Instrutor.js"; 
 
export class InstrutorHorista extends Instrutor { 
    constructor(matricula, nome, salarioBase, horasAula, valorHora) { 
        super(matricula, nome, salarioBase); 
        this.horasAula = horasAula; 
        this.valorHora = valorHora; 
    } 
 
    calcularPagamento() { 
        return this.horasAula * this.valorHora; 
    } 
 
    mostrarDados() { 
        console.log("\n--- HORISTA ---")
        super.mostrarDados()
        console.log(`Horas de aula: ${this.horasAula}`)
        console.log(`Valor da hora: R$${this.valorHora.toFixed(2)}`)
    } 
} 