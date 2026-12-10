import { Funcionario } from "./Funcionario.js";

export class Desenvolvedor extends Funcionario{
    constructor(matricula, nome, salarioBase, linguagemPrincipal, bonusProjeto){
        super(matricula, nome, salarioBase)
        this.linguagemPrincipal = linguagemPrincipal,
        this.bonusProjeto = bonusProjeto
    }

    calcularSalario(){
        return this.salarioBase + this.bonusProjeto
    }

    mostrarDados(){
        console.log("\n\n--- DESENVOLVEDOR ---")
        super.mostrarDados()
        console.log(`Bônus de participação de projetos: R$${this.bonusProjeto.toFixed(2)}`)
    }
}