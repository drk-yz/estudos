import { Instrutor } from "./Instrutor.js"; 
 
export class InstrutorEspecialista extends Instrutor { 
    constructor(matricula, nome, salarioBase, bonusProjeto) { 
        super(matricula, nome, salarioBase); 
        this.bonusProjeto = bonusProjeto; 
    } 

    calcularPagamento() { 
        return this.salarioBase + this.bonusProjeto; 
    } 
 
    mostrarDados() { 
        console.log("\n--- INSTRUTOR ESPECIALISTA ---")
        super.mostrarDados()
        console.log(`Bonus por projeto: R$${this.bonusProjeto}`)
    } 
} 