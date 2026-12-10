import { Funcionario } from "./Funcionario.js"

export class Vendedor extends Funcionario{
    constructor(matricula, nome, salarioBase, totalVendas){
        super(matricula, nome, salarioBase)
        this.totalVendas = totalVendas
    }

    calcularSalario(){
        return this.salarioBase + (this.totalVendas * (5/100))
    }

    mostrarDados(){
        console.log("\n\n--- VENDEDOR ---")
        super.mostrarDados()
        console.log(`Valor total em vendas: R$${this.totalVendas.toFixed(2)}`)
    }
} 