export class Instrutor { 
    #salarioBase; 
 
    constructor(matricula, nome, salarioBase) { 
        this.matricula = matricula; 
        this.nome = nome; 
        this.salarioBase = salarioBase; 
    } 
 
    get salarioBase() { 
        return this.#salarioBase; 
    } 
 
    set salarioBase(valor) { 
        if (valor < 0) { 
            console.log("Salário inválido."); 
            return false
        } 
 
        return this.#salarioBase = valor; 
    } 
 
    calcularPagamento() { 
        return this.#salarioBase; 
    } 
 
    mostrarDados() { 
        console.log(`Nome: ${this.nome}`)
        console.log(`Matricula: ${this.matricula}`)
        console.log(`Salário: R$${this.calcularPagamento()}`)
    } 
}