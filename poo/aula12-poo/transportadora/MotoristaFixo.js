import { Motorista } from "./Motorista.js";

export class MotoristaFixo extends Motorista{
    #salarioBase
    #bonusEntregas
    #quantidadeEntregas

    constructor(matricula, nome, categoria, telefone, salarioBase, bonusEntregas, quantidadeEntregas){
        super(matricula, nome, categoria, telefone)
        this.salarioBase = salarioBase
        this.bonusEntregas = bonusEntregas
        this.quantidadeEntregas = quantidadeEntregas
    }

    get salarioBase(){
        return this.#salarioBase
    }

    set salarioBase(valor){
        if(typeof valor != "number" || valor < 0 || Number.isNaN(valor)){
            console.log("Erro: Salário inválido")
            return this.#salarioBase = 0
        }
        return this.#salarioBase = valor
    }

    get bonusEntregas(){
        return this.#bonusEntregas
    }

    set bonusEntregas(valor){
        if(typeof valor != "number" || valor < 0 || Number.isNaN(valor)){
            console.log("Erro: Bonus por entregas inválido")
            return this.#bonusEntregas = 0
        }
        return this.#bonusEntregas = valor
    }

    get quantidadeEntregas(){
        return this.#quantidadeEntregas
    }

    set quantidadeEntregas(valor){
        if(typeof valor != "number" || valor < 0 || Number.isNaN(valor)){
            console.log("Erro: Quantidade de entregas inválido")
            return this.#quantidadeEntregas = 0
        }
        return this.#quantidadeEntregas = valor
    }

    calcularPagamento(){
        return this.salarioBase + (this.bonusEntregas * this.quantidadeEntregas)
    }

    mostrarDados(){
        let total = this.calcularPagamento()

        console.log("\n--- Motorista Fixo ---")
        super.mostrarDados()
        console.log(`Salário-base: R$${this.salarioBase}`)
        console.log(`Bonus de entregas: ${this.bonusEntregas}`)
        console.log(`Quantidade de entregas: ${this.quantidadeEntregas}`)
        console.log(`Valor total: R$${total}`)
        if(total === 0 ){
            total = "OBS: Bonus, quantidade de entregas ou salário-base são valores invalidos, trocar e tentar novamente"
            console.log(total)
        }        
    }    

}