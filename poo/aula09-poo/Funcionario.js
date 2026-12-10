export class Funcionario {
    constructor(matricula, nome, salarioBase){
        this.matricula = matricula,
        this.nome = nome,
        this.salarioBase = salarioBase
    }

    calcularSalario(){
        return this.salarioBase        
    }

    mostrarDados(){
        console.log(`Matricula: ${this.matricula}`)
        console.log(`Nome completo: ${this.nome}`)
        console.log(`Salário: R$${this.calcularSalario().toFixed(2)}`)
    }
}