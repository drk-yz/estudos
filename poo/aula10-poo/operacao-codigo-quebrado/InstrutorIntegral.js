import { Instrutor } from "./Instrutor.js"; 
 
export class InstrutorIntegral extends Instrutor { 
    constructor(matricula, nome, salarioBase, gratificacao) { 
        super(nome, matricula, salarioBase); 
        this.gratificacao = gratificacao; 
    }
 
    calcularPagamento() { 
        return this.salarioBase + this.gratificacao; 
    } 
 
    mostrarDados() { 
        console.log("\n--- INSTRUTOR INTEGRAL ---")
        super.mostrarDados()
        console.log()
    }
}