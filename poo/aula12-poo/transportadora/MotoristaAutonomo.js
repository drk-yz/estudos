import { Motorista } from "./Motorista.js";

export class MotoristaAutonomo extends Motorista{
    #valorPorEntrega
    #quantidadeEntregas
    #descontoOperacional
    constructor(matricula, nome, categoria, telefone, valorPorEntrega, quantidadeEntregas, descontoOperacional){
        super(matricula, nome, categoria, telefone)
        this.valorPorEntrega = valorPorEntrega
        this.quantidadeEntregas = quantidadeEntregas
        this.descontoOperacional = descontoOperacional
    }

    get valorPorEntrega(){
        return this.#valorPorEntrega
    }

    set valorPorEntrega(valor){
        if(typeof valor != "number" || valor < 0 || Number.isNaN(valor)){
            console.log("Erro: Valor por entregas inválido")
            return this.#valorPorEntrega = 0
        }
        return this.#valorPorEntrega = valor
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

    get descontoOperacional(){
        return this.#descontoOperacional
    }

    set descontoOperacional(valor){
        if(typeof valor != "number" || valor < 0 || Number.isNaN(valor)){
            console.log("Erro: Desconto operacional inválido")
            return this.#descontoOperacional = 0
        }
        return this.#descontoOperacional = valor
    }

    calcularPagamento(){
        return this.valorPorEntrega * this.quantidadeEntregas
    }

    mostrarDados(){
        let total = this.calcularPagamento()

        console.log("\n--- Motorista Autonomo ---")
        super.mostrarDados()
        console.log(`Valor por entrega: R$${this.valorPorEntrega}`)
        console.log(`Quantidade de entregas: ${this.quantidadeEntregas}`)
        console.log(`Desconto operacional: ${this.descontoOperacional}%`)
        console.log(`Valor total: R$${total}`)
        if(total === 0 ){
            total = "OBS: Bonus, quantidade de entregas ou salário-base são valores invalidos, trocar e tentar novamente"
            console.log(total)
        }          
    }
}